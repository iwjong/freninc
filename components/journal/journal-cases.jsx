import { galleries } from "../../lib/process-journal-galleries";
import { LightingChart, PlantChart, RoomChart, ZoneChart, plantFacts, roomTotal } from "./charts";
import { Figure, Plates } from "./figure";
import { Gallery } from "./gallery";
import { F, ProjectLinks, SectionHeading, years } from "./journal-shared";

export function UvaCase() {
  return (
    <section aria-labelledby="uva">
      <SectionHeading id="uva" />
      <p>
        On the builder’s plan, the tree in the middle of the playroom has a precise position. On the Explorer Map, it has a
        hollow where you can leave a wish. There’s even a line at the top of the map for the explorer to sign their name.
      </p>
      <p>
        We made both drawings for <em>Play as Care</em>, a room at UVA Health Children’s where children can practice movements
        during recovery. Take the canoe. A child can paddle sitting down or standing up. Three sensors in the room
        pick up the movement. As you sweep your arms, the view along the river changes.
      </p>
      <p>
        We also designed for days when paddling feels like too much. There’s a reading nook tucked into the trees
        and a spot in the middle where you can sit and watch the seasons turn.
      </p>

      <h3 id="section-5.3">What grows beside the water?</h3>
      <p>
        For the forest, we followed the route of the Lewis and Clark expedition. Our illustrators made a list of {plantFacts.total} plants.
        We could draw blue flax in the mountains or out on the plains. Wild rice belonged by the river.
        Little by little, the list told us where to put things.
      </p>
      <p>
        We drew the animals in the same detail, down to the markings on a brook trout. We took more liberties with Young Clark,
        the cartoon guide who helps children decide what to pack. A life jacket for the canoe? Sunscreen for the trail?
      </p>
      <Gallery n={F.uvaResearch} data={galleries.uvaResearch} />
      <details className="j-notebook">
        <summary>Inside the sketchbook · {plantFacts.total} plants and their habitats</summary>
        <PlantChart n={F.plants} />
      </details>

      <h3 id="room-4250">Projection tests in Room 4250</h3>
      <p>
        The ladder was still out when we projected Young Clark’s packing game onto the wall at UVA Health
        Children’s. Could you spot the life jacket and read its label from across the room?
      </p>
      <div className="j-figure j-figure--pair" id={`figure-${F.uvaRoom4250}`}>
        <Plates
          items={[
            {
              slug: "uva-playroom-4250-packing-game",
              alt: "A ladder stands beside a projection of Young Clark and his camping supplies. A forest and lake cover the window shades.",
              caption: "Young Clark’s packing game at full size, with the shades down.",
            },
            {
              slug: "uva-playroom-4250-mural-test",
              alt: "A team member faces the mountain mural as the ceiling projector casts a digital scene and its editing controls onto the wall.",
              caption: "We lined up the projected trees with the painted ones so the two forests looked like one.",
            },
          ]}
        />
      </div>

      <h3 id="section-5.4">The tree we had to rethink</h3>
      <p>
        Once we’d seen the projections at full size, we turned to the middle of the room.
        We’d planned to build the Wishing Tree out of wood, with a seat built into the trunk. Beside the painted forest,
        it looked out of place.
      </p>
      <p>
        We asked the tree makers at NatureMaker to build a more lifelike trunk over a steel frame. We took the seat out
        of the tree and wrapped a separate bench around its base.
      </p>
      <Gallery n={F.uvaDesign} data={galleries.uvaDesign} />

      <h3 id="playroom-light">A day in the playroom</h3>
      <p>
        How should the forest look at nine in the morning? We gave the room a warm light at first,
        let it grow cooler until one in the afternoon, then brought the warmth back toward evening.
      </p>
      <Gallery n={F.uvaLighting} data={galleries.uvaLighting} />
      <details className="j-notebook" id="section-5.5">
        <summary>How the light changes from morning to evening</summary>
        <LightingChart n={F.lighting} />
      </details>

      <h3 id="section-5.6">Can you follow a river down a hallway?</h3>
      <p>
        In the playroom, the river was a place to paddle. When UVA asked us back to work on wayfinding,
        we wondered if that same river could help a family find a hospital room.
      </p>
      <p>
        We went back to our notes on the Lewis and Clark route and drew four landscapes in UVA’s colors.
        We gave the river a green willow, filled the plains with purple wildflowers and painted the forest
        in blue shade. An orange sunset lit up the Rockies.
      </p>
      <Gallery n={F.uvaWayStudies} data={galleries.uvaWayStudies} />

      <p>
        In the Battle Building, we arranged the landscapes by elevation. Ride the elevator up from the third
        floor to the sixth and you climb from the river through the plains and forest to the mountains.
        In the main hospital, all four landscapes share the seventh floor. They tell you which way to turn
        when you step off the elevator.
      </p>
      <p>
        That’s where the animals came in. We took a cue from the bronze sculptures in the children’s garden
        and gave each landscape a pair of guides. Follow the green row in our signage manual.
        An otter marks the third floor of the Battle Building. A duck marks the entrance to neonatal
        intensive care in the main hospital. They live along the same river.
      </p>
      <Gallery n={F.uvaWayConcept} data={galleries.uvaWayConcept} />
      <p>
        Take the drawing for 7 North. From down the hall, you can pick out the strip of blue.
        Come closer and you can read the room numbers. See the fox at the end of the sign?
        There it is again, running through the birches on the wall.
      </p>

      <h3 id="section-5.7">The butterfly on the bear’s nose</h3>
      <p>
        On our drawing for the pediatric intensive care sign, a bear fits in a small orange circle beside
        the room numbers. At the entrance, the same bear fills a door.
      </p>
      <p>
        Look back at the mountain study and you’ll find a butterfly resting on a rock. In the mural, a cub
        chases butterflies around the corner. One lands on the big bear’s nose. So even if a child can’t
        read the sign yet, you can say, “Look for the bear with a butterfly on its nose.”
      </p>
      <Figure
        n={F.uvaWayDoors}
        size="wide"
        caption="We drew the door edges, entry button and visitor notices over the mural to check the fit. On the finished doors, the handle sits just to the left of the bear’s face."
      >
        <Plates
          items={[
            {
              slug: "uva-wayfinding-mountain-mural-signs",
              alt: "Door layout with the entry button and two notices on a post to the left of a bear in the orange woods.",
            },
            {
              slug: "uva-wayfinding-picu-doors",
              alt: "At the intensive care entrance, a cub leaps after butterflies on the left wall. A butterfly rests on the bear’s nose on the right door.",
            },
          ]}
        />
      </Figure>
      <p>
        By the time you reach a patient’s room, the bear has done its job. On the small sign beside
        the door, we left off the animal and set the room number in raised numerals with braille underneath.
      </p>
      <details className="j-notebook">
        <summary>How the signs changed from proposal to installation</summary>
        <p>
          Our entrance proposal pictured the purple plains rising into orange mountains between 7 Central and
          7 West. In the signage manual, the two entrances share the plains. You can see the change above the
          doors to 7 West, where a rabbit sits beside the numbers 7167 through 7182.
        </p>
        <Gallery n={F.uvaWaySigns} data={galleries.uvaWaySigns} />
        <ZoneChart n={F.zoneRooms} />
      </details>

      <h3 id="section-5.8">A wall worth looking at again</h3>
      <p>
        In the bone marrow transplant unit, a child might see the same wall for weeks. How much of the picture should
        give itself away on the first day?
      </p>
      <p>
        For <em>Quiet Wonder</em>, we tucked a family of beavers into tall grass. A child can find them with a tablet,
        or tap a bird in flight to hear its call. The characters also appear in a picture book, and the story extends
        to a mural in the Emergency Department.
      </p>
      <ProjectLinks ids={["uva-therapeutic-playroom", "uva-wayfinding", "uva-experience-design"]} />
    </section>
  );
}

export function StuderCase() {
  return (
    <section aria-labelledby="studer">
      <SectionHeading id="studer" />
      <p id="section-6.6">
        How long should a submarine voyage last? At Studer Family Children’s Hospital in Pensacola, we found the answer
        in the treatment schedule. We timed the film in the Movie Room to a 45-minute chemotherapy infusion.
        On screen, the submarine travels along the ocean floor past creatures that make their own light.
      </p>
      <p id="shore-to-twilight">
        The voyage starts long before the film does. In <em>Shore to Twilight</em>, gulls and pelicans greet you at
        the beach by the entrance. The playroom is still close to shore. The corridor and patient rooms take you into
        open water. By the time you reach the Movie Room, you’re deep enough to see the glow.
      </p>
      <p>
        Some children make that trip many times. We built in room for new scenes so they can find something
        different with a phone or tablet the next day.
      </p>

      <h3 id="section-6.3">How deep is this hallway?</h3>
      <p>
        We’d already used ocean depth as a map for <em>Through the Glass</em> in {years.studerIntensive}.
        Each department got its own depth. Pale blues and bright reef fish marked pediatric intensive care.
        The water turned a deeper green in the pre-op and recovery areas.
      </p>
      <Gallery n={F.studerDrawings} data={galleries.studerDrawings} />
      <p id="section-6.7">
        To get the effect of sunlight rippling underwater, we programmed hundreds of bulbs to change over the course
        of the day. The hospital needed the lights to stay off its network. We used small Raspberry Pi computers to
        run the lighting on a separate wireless network.
      </p>

      <h3 id="section-6.4">The dogs put on scuba gear</h3>
      <p>
        The hospital already had guides the children knew. We drew its therapy dogs in diving masks and put them on
        screens along the way from the waiting area to treatment. They turn up again in the underwater scenes children
        can explore from bed.
      </p>
      <p id="section-6.5">
        We turned wall screens into digital aquariums, then used augmented reality to let children explore the painted
        reef. Point a tablet at the mural and a fish swims into view, along with its name. Look closely at the wreck
        beside the red snapper. It’s the <em>Pete Tide II</em>,
        a supply vessel that became an artificial reef off Pensacola.
      </p>
      <Gallery n={F.studerApp} data={galleries.studerApp} />

      <h3 id="section-6.8">Back on shore</h3>
      <p>
        In {years.observation}, Ascension Sacred Heart Pensacola asked us to design a separate observation unit for
        older adults. We stayed close to the same stretch of coast, this time looking for places someone might
        recognize from land.
      </p>
      <p>
        In <em>Above the Bay</em>, the boardwalk at Pensacola Beach and the brick arches of Fort Pickens help
        distinguish one stretch of rooms from another. At the entrance, the view turns toward the Naval Air Station.
        Animated aircraft and lighting that follows the feel of daylight complete the scene.
      </p>
      <Gallery n={F.observation} data={galleries.observation} />
      <details className="j-notebook">
        <summary>Where the five landmarks appear across the unit</summary>
        <p>
          Three landmarks account for all {roomTotal} patient rooms. The other two appear at a nursing station and an entrance.
        </p>
        <RoomChart n={F.observationRooms} />
      </details>
      <ProjectLinks ids={["sfch-picu-pacu-family", "sfch-oncology", "ash-observation-unit"]} />
    </section>
  );
}

export function HcaCase() {
  return (
    <section aria-labelledby="hca">
      <SectionHeading id="hca" />
      <p>
        From the corridor at the Dwaine and Cynthia Willett Children’s Hospital of Savannah, you can look out into
        the garden and see a boat. Follow the path outside and a ramp takes you up to the wheel.
      </p>
      <p id="section-7.1">
        The hospital wanted children with different mobility needs to be able to play together. We worked with
        families, clinicians and child life specialists on a garden where a child could take the helm or sit with
        someone in the shade and watch.
      </p>
      <p id="section-7.3">
        We filmed trips along the Savannah River for the screen at the helm. Look down from the screen and there’s
        a wheel and a throttle within reach. Look up and you can see the real garden beyond the rail, planted with
        adagio grass, crepe myrtles and windmill palms.
      </p>
      <Gallery n={F.hcaDrawings} data={galleries.hcaDrawings} />

      <h3 id="section-7.4">What goes under a boat on dry land?</h3>
      <p>
        Our boat drawings show six speakers outside, three inside, a subwoofer and three outdoor displays.
        Before the crew could pour the concrete, we had to work out how to get the wiring to each one.
      </p>
      <p id="section-7.5">
        In the first construction photo, a worker is fitting conduit into a curved trench. By the last photo,
        the concrete has set. The route for the wiring is already out of sight.
      </p>
      <Gallery n={F.hcaBuild} data={galleries.hcaBuild} />
      <p id="section-7.6">
        For anyone staying indoors, we brought some water into the corridor, too. Walk past the fountain on the
        screen and the streams shift with you. A gesture can send butterflies across the water.
      </p>
      <ProjectLinks ids={["hca-healing-garden"]} />
    </section>
  );
}

export function TelfairCase() {
  return (
    <section aria-labelledby="telfair">
      <SectionHeading id="telfair" />
      <p id="section-8.1">
        One gallery wall at Telfair tells the story of two exhibitions. For <em>Impressionism</em>, we arranged
        pictures in circles across it. In <em>Maritime</em>, the circles became portholes.
      </p>
      <p>
        Telfair Museums wanted to introduce families to different artists on return visits. Our job was to make
        room for both an Impressionist garden and William O. Golding’s maritime drawings, while keeping the
        children’s museum recognizable from one visit to the next.
      </p>
      <p id="section-8.3">
        We started with what a family would see on every visit. Cut a wedge out of a circle, set it beside a
        triangle, then add a square with a notch. Together they spell CAM, for Children’s Art Museum. We carried
        those shapes and a palette of blue, pink and purple across flags, printed pieces and signs.
      </p>
      <Gallery n={F.telfairIdentity} data={galleries.telfairIdentity} />

      <h3 id="section-8.4">The shape of the gallery</h3>
      <p>
        On the floor plan, a line tells us where the wall curves. In the gallery, a grid of light shows
        what that curve does to a projected image. We can follow a single line from one end of the wall
        to the other and see where it bends.
      </p>
      <p>
        One rendering shows circles of brushwork on a dark wall. In another, daylight comes through a long
        window. Looking at both views helped us see what could change with each exhibition.
      </p>
      <Gallery n={F.telfairDrawings} data={galleries.telfairDrawings} />
      <p id="section-8.5">
        In our concept for <em>Impressionism</em>, a painted garden follows the curved wall. At your feet,
        projected lily pads float in a pond edged with real plants. A child can step into the picture while someone
        standing beside them takes in the whole painting.
      </p>
      <h3 id="section-8.6">A voyage through <em>Maritime</em></h3>
      <p>
        For <em>Maritime</em> in {years.telfairMaritime}, we started with the vessels Golding drew. A welcome mural
        leads to a voyage map. Pipes wind between the portholes. On the floor, a school of fish swims through
        projected water, and along the wall the Georgia coast comes into view.
      </p>
      <Gallery n={F.telfairMaritime} data={galleries.telfairMaritime} />
      <p id="museums">
        By then we’d drawn two submarines for very different reasons. In Pensacola we wanted the voyage to last
        as long as an infusion. In Savannah a family could linger over the rigging of a single ship for as long as they liked.
      </p>
      <ProjectLinks ids={["telfair-impressionism", "telfair-childrens-art-museum"]} />
    </section>
  );
}
