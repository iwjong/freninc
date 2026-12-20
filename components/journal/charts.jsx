import { scaleBand, scaleLinear, range, rollup } from "d3";
import {
  clientGroups,
  habitatOrder,
  lightingStops,
  observationThemes,
  plants,
  wayfindingZones,
  yearRange,
} from "../../lib/process-journal-data";

// Charts are drawn on the server with d3 scales and sent as plain SVG, so they need no script in the browser.
// Each one is drawn twice, for a wide and a narrow column; CSS shows the one that fits.

// Neutral grays only. The page carries no color of its own, so the project images are the only color on it.
export const INK = "#141414";
export const MUTED = "#6B6B6B";
export const RULE = "#DADADA";
export const QUIET = "#8C8C8C";
export const WIDE = 1000;
export const NARROW = 380;

export function Chart({ n, title, subtitle, description, source, wide, narrow, children }) {
  return (
    <figure className="j-figure j-figure--wide j-chart" id={`figure-${n}`}>
      <div className="j-chart-head">
        <p className="j-chart-title">{title}</p>
        <p className="j-chart-subtitle">{subtitle}</p>
      </div>
      <div className="j-chart-body">
        <div className="j-chart-wide">{wide(description)}</div>
        <div className="j-chart-narrow">{narrow(description)}</div>
      </div>
      {children}
      <figcaption>{source}</figcaption>
    </figure>
  );
}

export function Svg({ width, height, label, children }) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

/* Plants -------------------------------------------------------------- */

const habitatCounts = habitatOrder.map((habitat) => ({
  habitat,
  count: plants.filter((plant) => plant.habitats.includes(habitat)).length,
}));
const typeLabel = (type) => (["Flower", "Shrub", "Tree"].includes(type) ? type : "Other");
const typeCounts = rollup(plants, (rows) => rows.length, (plant) => typeLabel(plant.type));
const plantGroups = [
  { label: "Flowers", key: "Flower" },
  { label: "Shrubs", key: "Shrub" },
  { label: "Trees", key: "Tree" },
  { label: "Grasses, herbs and others", key: "Other" },
].map((group) => ({ ...group, rows: plants.filter((plant) => typeLabel(plant.type) === group.key) }));

export const plantFacts = {
  total: plants.length,
  plain: habitatCounts[0].count,
  flowers: typeCounts.get("Flower"),
  shrubs: typeCounts.get("Shrub"),
  trees: typeCounts.get("Tree"),
  unlisted: plants.filter((plant) => !plant.habitats.length).length,
};

function plantMatrix(description) {
  const row = 19;
  const nameWidth = 212;
  const cell = 28;
  const blockWidth = nameWidth + cell * habitatOrder.length;
  const blocks = [plantGroups.slice(0, 1), plantGroups.slice(1)];
  const top = 78;
  const lines = blocks.map((groups) => groups.flatMap((group) => [{ head: group }, ...group.rows.map((plant) => ({ plant }))]));
  const height = top + Math.max(...lines.map((list) => list.length)) * row + 8;
  const x = scaleBand(habitatOrder, [nameWidth, blockWidth]);
  return (
    <Svg width={WIDE} height={height} label={description}>
      {lines.map((list, block) => {
        // The slanted column heads reach past the block, so the second block stops short of the edge.
        const left = block * (WIDE - blockWidth - 24);
        return (
          <g key={block} transform={`translate(${left},0)`}>
            {habitatCounts.map(({ habitat, count }) => (
              <text
                key={habitat}
                className={habitat === "Plain" ? "c-strong" : "c-text"}
                fill={INK}
                transform={`translate(${x(habitat) + cell / 2 + 3},${top - 14}) rotate(-48)`}
              >
                {habitat} {count}
              </text>
            ))}
            {list.map((item, index) => {
              const y = top + index * row;
              if (item.head) {
                return (
                  <g key={item.head.key}>
                    <line x1="0" x2={blockWidth} y1={y + 2} y2={y + 2} stroke={INK} strokeWidth="1" />
                    <text className="c-strong" x="0" y={y + 15} fill={INK}>
                      {item.head.label}
                      <tspan className="c-text" fill={MUTED} dx="6">
                        {item.head.rows.length}
                      </tspan>
                    </text>
                  </g>
                );
              }
              const { plant } = item;
              const minor = typeLabel(plant.type) === "Other" && plant.type ? `, ${plant.type.toLowerCase()}` : "";
              return (
                <g key={plant.name}>
                  <text className="c-text" x="0" y={y + 13} fill={INK}>
                    {plant.name}
                    {minor ? <tspan fill={MUTED}>{minor}</tspan> : null}
                  </text>
                  {plant.habitats.length ? (
                    habitatOrder.map((habitat) =>
                      plant.habitats.includes(habitat) ? (
                        <circle key={habitat} cx={x(habitat) + cell / 2} cy={y + 9} r="4.5" fill={habitat === "Plain" ? INK : QUIET} />
                      ) : (
                        <circle key={habitat} cx={x(habitat) + cell / 2} cy={y + 9} r="1.25" fill={RULE} />
                      ),
                    )
                  ) : (
                    <text className="c-note" x={nameWidth + 8} y={y + 13} fill={MUTED}>
                      habitat not listed
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
    </Svg>
  );
}

function plantBars(description) {
  const width = 300;
  const row = 24;
  const labelWidth = 74;
  const types = [
    ["Flower", typeCounts.get("Flower")],
    ["Shrub", typeCounts.get("Shrub")],
    ["Tree", typeCounts.get("Tree")],
    ["Other", typeCounts.get("Other")],
  ];
  const x = scaleLinear([0, plants.length], [labelWidth, width - 34]);
  const second = 28 + habitatCounts.length * row + 30;
  const height = second + 24 + types.length * row + 4;
  const bars = (rows, top, highlight) =>
    rows.map(([name, count], index) => (
      <g key={name} transform={`translate(0,${top + index * row})`}>
        <text className="c-text" x="0" y="15" fill={INK}>
          {name}
        </text>
        <rect x={labelWidth} y="4" width={x(count) - labelWidth} height="14" fill={!highlight || name === highlight ? INK : QUIET} />
        <text className="c-strong" x={x(count) + 6} y="15" fill={INK}>
          {count}
        </text>
      </g>
    ));
  return (
    <Svg width={width} height={height} label={description}>
      <text className="c-strong" x="0" y="14" fill={INK}>
        Plants by habitat
      </text>
      {bars(
        habitatCounts.map(({ habitat, count }) => [habitat, count]),
        24,
        "Plain",
      )}
      <text className="c-strong" x="0" y={second + 10} fill={INK}>
        Plants by type
      </text>
      {bars(types, second + 20, null)}
    </Svg>
  );
}

export function PlantChart({ n }) {
  const { total, plain } = plantFacts;
  return (
    <Chart
      n={n}
      title={`${plain} of ${total} plants appear on our list for the plains`}
      subtitle="A plant can appear in more than one habitat. We left gaps where the design book gives no habitat."
      description={`${total} plants grouped by habitat. ${habitatCounts.map(({ habitat, count }) => `${habitat} ${count}`).join(", ")}. The full list is in the table that follows.`}
      source="From “Plants They Discovered” in the UVA playroom design book."
      wide={plantMatrix}
      narrow={plantBars}
    >
      <details className="j-data">
        <summary>View the {plants.length} plants as a table</summary>
        <div className="j-table-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Plant</th>
                <th scope="col">Type</th>
                <th scope="col">Habitat</th>
              </tr>
            </thead>
            <tbody>
              {plants.map((plant) => (
                <tr key={plant.name}>
                  <th scope="row">{plant.name}</th>
                  <td>{plant.type || "Not listed"}</td>
                  <td>{plant.habitats.join(", ") || "Not listed"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </Chart>
  );
}

/* Lighting ------------------------------------------------------------ */

function lighting(width, description) {
  const narrow = width === NARROW;
  const height = narrow ? 310 : 340;
  const margin = { top: 26, right: narrow ? 4 : 12, bottom: 58, left: narrow ? 40 : 58 };
  const x = scaleBand(
    lightingStops.map((stop) => stop.label),
    [margin.left, width - margin.right],
  ).padding(narrow ? 0.18 : 0.3);
  const y = scaleLinear([2500, 6500], [height - margin.bottom, margin.top]);
  return (
    <Svg width={width} height={height} label={description}>
      {y.ticks(4).map((tick) => (
        <g key={tick}>
          <line x1={margin.left} x2={width - margin.right} y1={y(tick)} y2={y(tick)} stroke={RULE} strokeWidth="1" />
          <text className="c-axis" x={margin.left - 8} y={y(tick) + 4} textAnchor="end" fill={MUTED}>
            {narrow ? tick : `${tick} K`}
          </text>
        </g>
      ))}
      {lightingStops.map((stop) => {
        const center = x(stop.label) + x.bandwidth() / 2;
        return (
          <g key={stop.label}>
            <rect x={x(stop.label)} y={y(stop.high)} width={x.bandwidth()} height={y(stop.low) - y(stop.high)} fill={INK} />
            <text className="c-strong" x={center} y={y(stop.high) - 7} textAnchor="middle" fill={INK}>
              {narrow ? `${stop.low}-${stop.high}` : `${stop.low} to ${stop.high} K`}
            </text>
            <text className="c-text" x={center} y={height - margin.bottom + 20} textAnchor="middle" fill={INK}>
              {narrow ? stop.label.replace("Before ", "By ").replace(":00", "") : stop.label}
              {stop.note ? "*" : ""}
            </text>
            <rect x={center - (narrow ? 5 : 34)} y={height - margin.bottom + (narrow ? 26 : 29)} width="10" height="10" fill={stop.hex} stroke={INK} strokeWidth="0.75" />
            {narrow ? null : (
              <text className="c-axis" x={center - 18} y={height - margin.bottom + 38} fill={MUTED}>
                {stop.hex}
              </text>
            )}
          </g>
        );
      })}
      <line x1={margin.left} x2={width - margin.right} y1={height - margin.bottom} y2={height - margin.bottom} stroke={INK} strokeWidth="1" />
    </Svg>
  );
}

export function LightingChart({ n }) {
  return (
    <Chart
      n={n}
      title="The coolest light comes at 1 PM"
      subtitle="The bars show the range of color temperatures in kelvin. Each square shows the color on the original dial."
      description={`Range chart of five lighting stops. ${lightingStops.map((stop) => `${stop.label}: ${stop.low} to ${stop.high} kelvin`).join("; ")}.`}
      source="From the UVA playroom design book. *The dial labels two positions “3:00 PM.” We’ve marked the later one “Before 6:00 PM.”"
      wide={(description) => lighting(WIDE, description)}
      narrow={(description) => lighting(NARROW, description)}
    />
  );
}

/* Wayfinding zones ---------------------------------------------------- */

function zones(width, description) {
  const narrow = width === NARROW;
  const left = narrow ? 4 : 196;
  const row = 50;
  const top = 8;
  const height = top + wayfindingZones.length * row + 34;
  const x = scaleLinear([7120, 7190], [left, width - 10]);
  const axisY = top + wayfindingZones.length * row + 4;
  return (
    <Svg width={width} height={height} label={description}>
      {x.ticks(narrow ? 4 : 7).map((tick) => (
        <g key={tick}>
          <line x1={x(tick)} x2={x(tick)} y1={top} y2={axisY} stroke={RULE} strokeWidth="1" />
          <text className="c-axis" x={x(tick)} y={axisY + 18} textAnchor="middle" fill={MUTED}>
            {tick}
          </text>
        </g>
      ))}
      {wayfindingZones.map((zone, index) => {
        const y = top + index * row;
        // Narrow: the range is written at the end of the label line, clear of the bars.
        const barY = narrow ? y + 28 : y + 26;
        return (
          <g key={zone.zone}>
            <text className="c-strong" x={narrow ? left : 0} y={y + 18} fill={INK}>
              {zone.zone}
              {narrow ? (
                <tspan className="c-text" fill={MUTED} dx="6">
                  {zone.unit}
                </tspan>
              ) : null}
            </text>
            {narrow ? null : (
              <text className="c-text" x="0" y={y + 35} fill={MUTED}>
                {zone.unit}, {zone.colorName} signs
              </text>
            )}
            {zone.rooms ? (
              <g>
                <rect x={x(zone.rooms[0])} y={barY} width={x(zone.rooms[1]) - x(zone.rooms[0])} height="12" fill={INK} />
                <text className="c-text" x={narrow ? width - 10 : x(zone.rooms[0])} y={narrow ? y + 18 : barY - 6} textAnchor={narrow ? "end" : "start"} fill={INK}>
                  Rooms {zone.rooms[0]} to {zone.rooms[1]}
                </text>
              </g>
            ) : (
              <g>
                <line x1={left + (narrow ? 0 : 8)} x2={width - 10} y1={barY + 6} y2={barY + 6} stroke={QUIET} strokeWidth="1.5" strokeDasharray="2 5" />
                <text className="c-text" x={narrow ? width - 10 : left + 8} y={narrow ? y + 18 : barY - 6} textAnchor={narrow ? "end" : "start"} fill={INK}>
                  {narrow ? "No room numbers" : "No room numbers on the sign set"}
                </text>
              </g>
            )}
          </g>
        );
      })}
      <line x1={left} x2={width - 10} y1={axisY} y2={axisY} stroke={INK} strokeWidth="1" />
    </Svg>
  );
}

export function ZoneChart({ n }) {
  return (
    <Chart
      n={n}
        title="Room numbers in the early sign proposal"
      subtitle="Three proposed signs list room numbers. The river sign names the neonatal intensive care unit."
      description={`Range chart of room numbers by zone. ${wayfindingZones.map((zone) => `${zone.zone}, ${zone.unit}: ${zone.rooms ? `rooms ${zone.rooms[0]} to ${zone.rooms[1]}` : "no room numbers on the sign set"}`).join("; ")}.`}
      source="From the sign mock-ups for UVA Health Children’s."
      wide={(description) => zones(WIDE, description)}
      narrow={(description) => zones(NARROW, description)}
    />
  );
}

/* Observation unit ---------------------------------------------------- */

export const roomTotal = observationThemes.reduce((sum, theme) => sum + theme.rooms, 0);

function rooms(width, description) {
  const narrow = width === NARROW;
  const left = narrow ? 0 : 214;
  const size = narrow ? 17 : 18;
  const gap = 4;
  // In the narrow drawing the note sits on its own line under the squares, so it never runs off the edge.
  const rowHeight = (theme) => (narrow ? (theme.rooms ? 66 : 44) : 38);
  const tops = [];
  let height = 0;
  observationThemes.forEach((theme) => {
    tops.push(height);
    height += rowHeight(theme);
  });
  height += 6;
  return (
    <Svg width={width} height={height} label={description}>
      {observationThemes.map((theme, index) => {
        const y = tops[index];
        const squaresY = narrow ? y + 22 : y + 8;
        const after = left + theme.rooms * (size + gap) + (theme.rooms ? 8 : 0);
        const noteX = narrow ? 0 : after;
        const noteY = narrow ? (theme.rooms ? squaresY + size + 16 : y + 31) : squaresY + 13;
        return (
          <g key={theme.theme}>
            {narrow ? null : <line x1="0" x2={width} y1={y + 0.5} y2={y + 0.5} stroke={RULE} strokeWidth="1" />}
            <text className="c-strong" x="0" y={narrow ? y + 14 : y + 22} fill={INK}>
              {theme.theme}
            </text>
            {range(theme.rooms).map((room) => (
              <rect key={room} x={left + room * (size + gap)} y={squaresY} width={size} height={size} fill={INK} />
            ))}
            <text className="c-text" x={noteX} y={noteY} fill={MUTED}>
              {theme.rooms ? `${theme.rooms} rooms` : "No patient rooms"}
              {theme.other.length ? `, ${theme.other.join(" and ")}` : ""}
            </text>
          </g>
        );
      })}
    </Svg>
  );
}

export function RoomChart({ n }) {
  return (
    <Chart
      n={n}
      title={`A map of ${roomTotal} rooms, two nursing stations and two entrances`}
      subtitle="Spaces assigned to each mural theme in the senior observation unit. Each square is one patient room."
      description={`Unit chart. ${observationThemes.map((theme) => `${theme.theme}: ${theme.rooms} patient rooms${theme.other.length ? `, ${theme.other.join(" and ")}` : ""}`).join("; ")}.`}
      source="From the observation unit plan at Ascension Sacred Heart Pensacola."
      wide={(description) => rooms(WIDE, description)}
      narrow={(description) => rooms(NARROW, description)}
    />
  );
}

/* Project timeline ---------------------------------------------------- */

export function timelineFacts(projects) {
  const groups = clientGroups.map((group) => ({
    ...group,
    rows: group.ids.map((id) => {
      const project = projects.find((item) => item.id === id);
      if (!project) throw new Error(`Unknown project id: ${id}`);
      const [start, end] = yearRange(project.year);
      return { id, title: project.title, start, end };
    }),
  }));
  const repeat = groups.filter((group) => group.rows.length > 1);
  return {
    groups,
    total: groups.reduce((sum, group) => sum + group.rows.length, 0),
    repeatClients: repeat.length,
    repeatProjects: repeat.reduce((sum, group) => sum + group.rows.length, 0),
  };
}

function timeline(width, description, facts) {
  const narrow = width < WIDE;
  const left = narrow ? 146 : 268;
  const row = 22;
  const top = 26;
  const years = range(2019, 2026);
  const x = scaleBand(years, [left, width - 4]);
  let cursor = top;
  const placed = facts.groups.map((group) => {
    const head = cursor + 6;
    cursor += row + 6;
    const rows = group.rows.map((project) => {
      const y = cursor;
      cursor += row;
      return { ...project, y };
    });
    cursor += 6;
    return { ...group, head, rows };
  });
  const height = cursor + 4;
  return (
    <Svg width={width} height={height} label={description}>
      {years.map((year) => (
        <g key={year}>
          <line x1={x(year)} x2={x(year)} y1={top - 6} y2={height - 4} stroke={RULE} strokeWidth="1" />
          <text className="c-axis" x={x(year) + x.bandwidth() / 2} y="12" textAnchor="middle" fill={MUTED}>
            {narrow ? `’${String(year).slice(2)}` : year}
          </text>
        </g>
      ))}
      <line x1={width - 4} x2={width - 4} y1={top - 6} y2={height - 4} stroke={RULE} strokeWidth="1" />
      {placed.map((group) => {
        const returning = group.rows.length > 1;
        return (
          <g key={group.client}>
            <line x1="0" x2={width - 4} y1={group.head - 4} y2={group.head - 4} stroke={INK} strokeWidth="1" />
            <text className="c-strong" x="0" y={group.head + 14} fill={INK}>
              {narrow ? group.client.replace(", Pensacola", "") : group.client}
            </text>
            {group.rows.map((project) => (
              <g key={project.id}>
                <text className="c-text" x="0" y={project.y + 15} fill={returning ? INK : MUTED}>
                  {project.title}
                </text>
                <rect
                  x={x(project.start) + 2}
                  y={project.y + 5}
                  width={x(project.end) + x.bandwidth() - x(project.start) - 4}
                  height="12"
                  fill={returning ? INK : QUIET}
                />
              </g>
            ))}
          </g>
        );
      })}
    </Svg>
  );
}

const numberWords = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
export const word = (value) => numberWords[value] ?? String(value);
export const Word = (value) => word(value).replace(/^./, (letter) => letter.toUpperCase());

export function TimelineChart({ n, projects }) {
  const facts = timelineFacts(projects);
  return (
    <Chart
      n={n}
      title={`${Word(facts.total)} projects, 2019–2025`}
      subtitle={`The dark bars show the ${word(facts.repeatProjects)} projects we worked on with ${word(facts.repeatClients)} returning clients.`}
      description={`Timeline from 2019 to 2025. ${facts.groups.map((group) => `${group.client}: ${group.rows.map((project) => `${project.title}, ${project.start === project.end ? project.start : `${project.start} to ${project.end}`}`).join("; ")}`).join(". ")}.`}
      source="From the FREN project archive."
      wide={(description) => timeline(WIDE, description, facts)}
      narrow={(description) => timeline(300, description, facts)}
    />
  );
}
