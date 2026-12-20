import { scaleBand, range } from "d3";
import { Chart, Svg, INK, MUTED, RULE, QUIET, WIDE, NARROW } from "./charts";

// The six materials of the journal, each drawn as a square of plain geometry: gray hairlines, one black mark, no color.
// Like the charts, the diagram is drawn on the server with d3 scales, once for a wide column and once for a narrow one.

const round = (value) => Math.round(value * 100) / 100;

// A row of square panels with a name and a two-line note under each.
function panels(width, columns, items, description) {
  const gap = width === NARROW ? 16 : 24;
  const x = scaleBand(range(columns), [0, width]).paddingInner((gap * columns) / (width + gap));
  const size = Math.floor(x.bandwidth());
  const rowHeight = size + (width === NARROW ? 62 : 58);
  const rows = Math.ceil(items.length / columns);
  return (
    <Svg width={width} height={rows * rowHeight - 8} label={description}>
      {items.map((item, index) => {
        const left = Math.round(x(index % columns));
        const top = Math.floor(index / columns) * rowHeight;
        return (
          <g key={item.name} transform={`translate(${left},${top})`}>
            <rect x="0.5" y="0.5" width={size - 1} height={size - 1} fill="none" stroke={RULE} strokeWidth="1" />
            {item.draw(size)}
            <text className="c-strong" x="0" y={size + 20} fill={INK}>
              {item.name}
            </text>
            {item.note.map((line, row) => (
              <text className="c-note" key={line} x="0" y={size + 37 + row * 15} fill={MUTED}>
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </Svg>
  );
}

const materials = [
  {
    name: "Space",
    note: ["Where will you", "turn next?"],
    // A plan: one route with a turn in it, and the place it leads to.
    draw: (s) => (
      <g fill="none">
        <rect x={round(s * 0.14)} y={round(s * 0.14)} width={round(s * 0.72)} height={round(s * 0.72)} stroke={QUIET} strokeWidth="1" />
        <line x1={round(s * 0.5)} x2={round(s * 0.5)} y1={round(s * 0.14)} y2={round(s * 0.5)} stroke={QUIET} strokeWidth="1" />
        <path d={`M${round(s * 0.26)} ${s} L${round(s * 0.26)} ${round(s * 0.68)} L${round(s * 0.7)} ${round(s * 0.68)} L${round(s * 0.7)} ${round(s * 0.36)}`} stroke={INK} strokeWidth="2" />
        <circle cx={round(s * 0.7)} cy={round(s * 0.3)} r={round(s * 0.06)} fill={INK} />
      </g>
    ),
  },
  {
    name: "Story",
    note: ["What connects", "one room to another?"],
    // A sequence: four moments on one line, the last one reached.
    draw: (s) => (
      <g>
        <path d={`M${round(s * 0.16)} ${round(s * 0.7)} C ${round(s * 0.36)} ${round(s * 0.7)}, ${round(s * 0.4)} ${round(s * 0.34)}, ${round(s * 0.84)} ${round(s * 0.3)}`} fill="none" stroke={QUIET} strokeWidth="1" />
        {[
          [0.16, 0.7],
          [0.36, 0.6],
          [0.58, 0.39],
        ].map(([x, y]) => (
          <circle key={x} cx={round(s * x)} cy={round(s * y)} r={round(s * 0.045)} fill="#fff" stroke={INK} strokeWidth="1.25" />
        ))}
        <circle cx={round(s * 0.84)} cy={round(s * 0.3)} r={round(s * 0.07)} fill={INK} />
      </g>
    ),
  },
  {
    name: "Light",
    note: ["How does the room", "change by evening?"],
    // Seven bars that thin from left to right, as light falls away.
    draw: (s) => (
      <g>
        {range(7).map((bar) => (
          <line
            key={bar}
            x1={round(s * (0.2 + bar * 0.1))}
            x2={round(s * (0.2 + bar * 0.1))}
            y1={round(s * 0.2)}
            y2={round(s * 0.8)}
            stroke={bar < 3 ? INK : QUIET}
            strokeWidth={round(Math.max(1, s * 0.07 * (1 - bar / 7)))}
          />
        ))}
      </g>
    ),
  },
  {
    name: "Sound",
    note: ["Where can you", "sit quietly?"],
    // A source and four arcs, each wider and fainter than the last.
    draw: (s) => (
      <g fill="none">
        {range(4).map((arc) => {
          const r = s * (0.2 + arc * 0.16);
          return (
            <path
              key={arc}
              d={`M${round(s * 0.2)} ${round(s * 0.8 - r)} A ${round(r)} ${round(r)} 0 0 1 ${round(s * 0.2 + r)} ${round(s * 0.8)}`}
              stroke={arc === 0 ? INK : QUIET}
              strokeWidth={arc === 0 ? 2 : 1}
            />
          );
        })}
        <circle cx={round(s * 0.2)} cy={round(s * 0.8)} r={round(s * 0.05)} fill={INK} />
      </g>
    ),
  },
  {
    name: "Image and color",
    note: ["What will you spot", "from a distance?"],
    // Three overlapping squares; one is filled.
    draw: (s) => (
      <g>
        <rect x={round(s * 0.18)} y={round(s * 0.18)} width={round(s * 0.4)} height={round(s * 0.4)} fill="none" stroke={QUIET} strokeWidth="1" />
        <rect x={round(s * 0.42)} y={round(s * 0.42)} width={round(s * 0.4)} height={round(s * 0.4)} fill={INK} />
        <rect x={round(s * 0.3)} y={round(s * 0.3)} width={round(s * 0.4)} height={round(s * 0.4)} fill="none" stroke={INK} strokeWidth="1.25" />
      </g>
    ),
  },
  {
    name: "Play",
    note: ["What happens", "when you move?"],
    // A move, drawn as a dashed arc from an open circle, and the answer it reaches.
    draw: (s) => (
      <g>
        <path
          d={`M${round(s * 0.22)} ${round(s * 0.72)} Q ${round(s * 0.5)} ${round(s * 0.02)}, ${round(s * 0.78)} ${round(s * 0.6)}`}
          fill="none"
          stroke={QUIET}
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <circle cx={round(s * 0.22)} cy={round(s * 0.72)} r={round(s * 0.055)} fill="#fff" stroke={INK} strokeWidth="1.25" />
        <circle cx={round(s * 0.78)} cy={round(s * 0.62)} r={round(s * 0.08)} fill={INK} />
      </g>
    ),
  },
];

export function MaterialsDiagram({ n }) {
  const description = `Six square diagrams, one for each material. ${materials.map((item) => `${item.name}: ${item.note.join(" ").toLowerCase()}`).join(". ")}.`;
  return (
    <Chart
      n={n}
      title="What shapes a visit?"
      subtitle="We use these six questions to look back at the rooms in this journal."
      description={description}
      source="Diagram by FREN, drawn for this journal."
      wide={() => panels(WIDE, 6, materials, description)}
      narrow={() => panels(NARROW, 2, materials, description)}
    />
  );
}

// Section 2. The same square panels as the materials diagram: a gray field, one black mark, a name and a note.

const lynch = [
  {
    name: "Path",
    note: ["Where people move", "through a place"],
    draw: (s) => (
      <g fill="none">
        <path d={`M${round(s * 0.22)} ${round(s * 0.78)} L${round(s * 0.22)} ${round(s * 0.38)} L${round(s * 0.8)} ${round(s * 0.38)}`} stroke={QUIET} strokeWidth="7" strokeLinejoin="round" />
        <path d={`M${round(s * 0.22)} ${round(s * 0.78)} L${round(s * 0.22)} ${round(s * 0.38)} L${round(s * 0.8)} ${round(s * 0.38)}`} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      </g>
    ),
  },
  {
    name: "Edge",
    note: ["A boundary, not", "a way through"],
    draw: (s) => (
      <g>
        <line x1={round(s * 0.58)} x2={round(s * 0.58)} y1={round(s * 0.16)} y2={round(s * 0.84)} stroke={INK} strokeWidth="2" />
        {range(4).map((mark) => (
          <line key={mark} x1={round(s * 0.58)} x2={round(s * 0.82)} y1={round(s * (0.28 + mark * 0.14))} y2={round(s * (0.28 + mark * 0.14))} stroke={QUIET} strokeWidth="1" />
        ))}
      </g>
    ),
  },
  {
    name: "District",
    note: ["An area with", "one character"],
    draw: (s) => (
      <g fill="none">
        <rect x={round(s * 0.16)} y={round(s * 0.16)} width={round(s * 0.68)} height={round(s * 0.68)} stroke={QUIET} strokeWidth="1" />
        <rect x={round(s * 0.34)} y={round(s * 0.28)} width={round(s * 0.4)} height={round(s * 0.44)} fill={INK} />
      </g>
    ),
  },
  {
    name: "Node",
    note: ["A junction, or", "a concentration"],
    draw: (s) => (
      <g>
        <path d={`M${round(s * 0.16)} ${round(s * 0.5)} H${round(s * 0.84)} M${round(s * 0.5)} ${round(s * 0.16)} V${round(s * 0.84)}`} fill="none" stroke={QUIET} strokeWidth="1.25" />
        <circle cx={round(s * 0.5)} cy={round(s * 0.5)} r={round(s * 0.07)} fill={INK} />
      </g>
    ),
  },
  {
    name: "Landmark",
    note: ["A point used", "as a reference"],
    draw: (s) => (
      <g>
        <line x1={round(s * 0.16)} x2={round(s * 0.84)} y1={round(s * 0.74)} y2={round(s * 0.74)} stroke={QUIET} strokeWidth="1" />
        <rect x={round(s * 0.6)} y={round(s * 0.32)} width={round(s * 0.08)} height={round(s * 0.42)} fill={INK} />
        <circle cx={round(s * 0.64)} cy={round(s * 0.26)} r={round(s * 0.05)} fill={INK} />
      </g>
    ),
  },
];

export function LynchDiagram({ n }) {
  const description = `Five diagrams of the elements Lynch named. ${lynch.map((item) => `${item.name}: ${item.note.join(" ").toLowerCase()}`).join(". ")}.`;
  return (
    <Chart
      n={n}
      title="Five elements people use to picture a place"
      subtitle="Paths, edges, districts, nodes and landmarks. A place is legible when these are easy to recognize and to organize."
      description={description}
      source="Diagram by FREN, drawn for this journal, after Lynch (1960)."
      wide={() => panels(WIDE, 5, lynch, description)}
      narrow={() => panels(NARROW, 2, lynch, description)}
    />
  );
}

const gestalt = [
  {
    name: "Proximity",
    note: ["Marks near each", "other form a group"],
    draw: (s) => (
      <g>
        {[0.18, 0.3, 0.42, 0.64, 0.76, 0.88].map((x) => (
          <circle key={x} cx={round(s * x)} cy={round(s * 0.5)} r={round(s * 0.045)} fill={INK} />
        ))}
      </g>
    ),
  },
  {
    name: "Similarity",
    note: ["Marks that look", "alike form a group"],
    draw: (s) => (
      <g>
        {[0.22, 0.4, 0.58, 0.76].map((x, index) =>
          index < 2 ? (
            <circle key={x} cx={round(s * x)} cy={round(s * 0.5)} r={round(s * 0.07)} fill={INK} />
          ) : (
            <rect key={x} x={round(s * x - s * 0.06)} y={round(s * 0.44)} width={round(s * 0.12)} height={round(s * 0.12)} fill="none" stroke={INK} strokeWidth="1.25" />
          ),
        )}
      </g>
    ),
  },
  {
    name: "Continuation",
    note: ["A line is seen as", "keeping its course"],
    draw: (s) => (
      <g fill="none">
        <path d={`M${round(s * 0.16)} ${round(s * 0.72)} L${round(s * 0.5)} ${round(s * 0.5)} L${round(s * 0.5)} ${round(s * 0.18)}`} stroke={QUIET} strokeWidth="1.25" />
        <path d={`M${round(s * 0.16)} ${round(s * 0.72)} L${round(s * 0.84)} ${round(s * 0.28)}`} stroke={INK} strokeWidth="2" />
      </g>
    ),
  },
  {
    name: "Figure and ground",
    note: ["One region is", "the shape"],
    draw: (s) => <circle cx={round(s * 0.5)} cy={round(s * 0.5)} r={round(s * 0.22)} fill={INK} />,
  },
];

export function GestaltDiagram({ n }) {
  const description = `Four diagrams of grouping. ${gestalt.map((item) => `${item.name}: ${item.note.join(" ").toLowerCase()}`).join(". ")}.`;
  return (
    <Chart
      n={n}
      title="Separate marks are seen as groups"
      subtitle="Proximity, similarity, continuation, and the split between figure and ground. The grouping happens before the marks are read."
      description={description}
      source="Diagram by FREN, drawn for this journal, after Wertheimer (1923) and Rubin (1915)."
      wide={() => panels(WIDE, 4, gestalt, description)}
      narrow={() => panels(NARROW, 2, gestalt, description)}
    />
  );
}

const MID = "#8c8c8c";

// The same gray on a light ground and a dark one. Hue is left out: this page is black, white and gray.
function contrast(width, description) {
  const narrow = width === NARROW;
  const gap = narrow ? 16 : 24;
  const boxW = Math.floor((width - gap) / 2);
  const boxH = narrow ? 148 : 228;
  const chip = narrow ? 46 : 72;
  const grounds = [
    { name: "Light ground", note: "The gray looks darker", fill: "#fff", stroke: RULE },
    { name: "Dark ground", note: "The gray looks lighter", fill: INK, stroke: INK },
  ];
  return (
    <Svg width={width} height={boxH + 52} label={description}>
      {grounds.map((ground, index) => {
        const left = index * (boxW + gap);
        return (
          <g key={ground.name} transform={`translate(${left},0)`}>
            <rect x="0.5" y="0.5" width={boxW - 1} height={boxH - 1} fill={ground.fill} stroke={ground.stroke} strokeWidth="1" />
            <rect x={round((boxW - chip) / 2)} y={round((boxH - chip) / 2)} width={chip} height={chip} fill={MID} />
            <text className="c-strong" x="0" y={boxH + 22} fill={INK}>
              {ground.name}
            </text>
            <text className="c-note" x="0" y={boxH + 40} fill={MUTED}>
              {ground.note}
            </text>
          </g>
        );
      })}
    </Svg>
  );
}

export function ContrastDiagram({ n }) {
  const description = "Two panels. Each holds the same mid-gray square. One square sits on white and looks darker. The other sits on black and looks lighter.";
  return (
    <Chart
      n={n}
      title="The same gray looks different on different grounds"
      subtitle="Both center squares are one gray. Only the ground changes. The drawing shows lightness, not hue."
      description={description}
      source="Diagram by FREN, drawn for this journal, after Albers (1963)."
      wide={(label) => contrast(WIDE, label)}
      narrow={(label) => contrast(NARROW, label)}
    />
  );
}

// 1.618, to three places, as the text states it. The larger part of the division is a square.
const PHI = 1.618;

function proportion(width, description) {
  const narrow = width === NARROW;
  const unit = narrow ? 46 : 104;
  const gap = narrow ? 0 : 32;
  const items = [
    { name: "Golden section", note: "1 : 1.618", units: PHI, divide: true },
    { name: "Room sign", note: "8 × 8 in", units: 1, divide: false },
    { name: "Overhead sign", note: "48 × 8 in", units: 6, divide: false },
  ];
  const row = unit + (narrow ? 64 : 56);
  return (
    <Svg width={width} height={narrow ? items.length * row - 12 : unit + 48} label={description}>
      {items.map((item, index) => {
        const shapeW = round(unit * item.units);
        const x = narrow ? 0 : items.slice(0, index).reduce((sum, earlier) => sum + round(unit * earlier.units) + gap, 0);
        const y = narrow ? index * row : 0;
        return (
          <g key={item.name} transform={`translate(${x},${y})`}>
            <rect x="0.5" y="0.5" width={shapeW - 1} height={unit - 1} fill="none" stroke={INK} strokeWidth="1.25" />
            {item.divide ? <line x1={unit} x2={unit} y1="0" y2={unit} stroke={QUIET} strokeWidth="1" /> : null}
            {item.units === 6
              ? range(5).map((line) => <line key={line} x1={unit * (line + 1)} x2={unit * (line + 1)} y1="0" y2={unit} stroke={QUIET} strokeWidth="1" />)
              : null}
            <text className="c-strong" x="0" y={unit + 22} fill={INK}>
              {item.name}
            </text>
            <text className="c-note" x="0" y={unit + 40} fill={MUTED}>
              {item.note}
            </text>
          </g>
        );
      })}
    </Svg>
  );
}

export function ProportionDiagram({ n }) {
  const description = "Three outlines of equal height. A golden rectangle of about 1 to 1.618, divided so its larger part is a square. A square room sign, 8 by 8 inches. An overhead sign, 48 by 8 inches, drawn as six of those squares.";
  return (
    <Chart
      n={n}
      title="The golden section beside two sign formats"
      subtitle="All three share one height. The room sign is one 8-inch square. The overhead sign is six of them. Neither sign is a golden rectangle."
      description={description}
      source="Diagram by FREN, drawn for this journal. Sign sizes are read from the sign drawing in case 3."
      wide={(label) => proportion(WIDE, label)}
      narrow={(label) => proportion(NARROW, label)}
    />
  );
}
