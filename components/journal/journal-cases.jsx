import { galleries } from "../../lib/process-journal-galleries";
import { LightingChart, PlantChart, RoomChart, ZoneChart, plantFacts, roomTotal } from "./charts";
import { Figure, Picture, Plates } from "./figure";
import { Gallery } from "./gallery";
import { F, ProjectLinks, SectionHeading, years } from "./journal-shared";

export function SpatialDesign() {
  return (
    <section id="uva" aria-labelledby="spatial-design">
      <SectionHeading id="spatial-design" />
      <p>
        We draw a space from above to see how everything fits. Then we follow a visitor through it.
        What draws you across the room? Where could you pause without getting in someone’s way?
      </p>
      <p>
        On the builder’s plan, the tree in the middle of the playroom has a precise position.
        On the children’s map, it has a hollow where you can leave a wish. There’s even a line
        at the top for the explorer to sign their name.
      </p>
      <p>
        The room gives children a way to practice movements during recovery. Three sensors pick up
        the sweep of a paddle stroke, seated or standing, and the view along the river changes.
        On a quieter day, there’s a reading nook tucked into the trees.
      </p>

      <h3 id="section-5.3">Researching a landscape before drawing it</h3>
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
      <h3>Inside the sketchbook · {plantFacts.total} plants and their habitats</h3>
      <PlantChart n={F.plants} />

      <h3 id="room-4250">Testing a projection at full scale</h3>
      <p>
        A label that’s easy to read on a monitor can disappear across a room. While the ladder
        was still out, we projected the packing game onto the wall and stepped back.
        Could we spot the life jacket and read its label from the far side?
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

      <ProjectLinks ids={["uva-therapeutic-playroom"]} />
    </section>
  );
}

export function LightingDesign() {
  return (
    <section id="playroom-light" aria-labelledby="lighting">
      <SectionHeading id="lighting" />
      <p>
        We test light against the surfaces it will fall on, then decide how it should change
        while people are there. In the painted forest, we started with warm morning light,
        let it grow cooler until one in the afternoon and brought the warmth back toward evening.
      </p>
      <Gallery n={F.uvaLighting} data={galleries.uvaLighting} />
      <h3 id="section-5.5">Programming color temperature</h3>
      <LightingChart n={F.lighting} />

      <h3 id="section-6.7">Building the lighting controls</h3>
      <p>
        For an underwater scene in another hospital, we programmed hundreds of bulbs to make
        sunlight appear to ripple through water. The hospital needed the lights to stay off its
        network, so we used small Raspberry Pi computers to run them on a separate wireless network.
      </p>
    </section>
  );
}

export function Wayfinding() {
  return (
    <section id="section-5.6" aria-labelledby="wayfinding">
      <SectionHeading id="wayfinding" />
      <p>
        We sketch the trip from the elevator to the door. At each turn we ask what people can
        see, what they need to decide and how they’ll know they’ve arrived. A color can carry
        across a long corridor. A room number matters most up close.
      </p>

      <h3>Turning a story into a map</h3>
      <p>
        For a children’s hospital, we started with a river families knew from the playroom.
        It became one of four landscapes in the hospital’s colors. A green willow marks the river,
        purple wildflowers cover the plains, the forest sits in blue shade and an orange sunset
        lights up the Rockies.
      </p>
      <Gallery n={F.uvaWayStudies} data={galleries.uvaWayStudies} />

      <p>
        In one building, we arranged the landscapes by elevation. Ride the elevator up from the third
        floor to the sixth and you climb from the river through the plains and forest to the mountains.
        In the main hospital, all four landscapes share the seventh floor. They tell you which way to turn
        when you step off the elevator.
      </p>
      <p>
        That’s where the animals came in. We took a cue from the bronze sculptures in the children’s garden
        and gave each landscape a pair of guides. Follow the green row in our signage manual.
        An otter marks the third floor in one building. A duck marks the entrance to neonatal
        intensive care in the main hospital. They live along the same river.
      </p>
      <Gallery n={F.uvaWayConcept} data={galleries.uvaWayConcept} />
      <p>
        Take the drawing for 7 North. From down the hall, you can pick out the strip of blue.
        Come closer and you can read the room numbers. See the fox at the end of the sign?
        There it is again, running through the birches on the wall.
      </p>

      <h3 id="section-5.7">A landmark you can describe to a child</h3>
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

      <h3 id="wayfinding-guidelines">How the signs changed from proposal to installation</h3>
      <p>
        Imagine stepping off the elevator with a child on your way to 7 West. You can see
        the band of color above the doors before you can read a word. As you walk closer,
        the animal, the unit name and the room numbers come into focus.
      </p>
      <p>
        We turned that sequence into wayfinding guidelines. The drawings show which cues
        belong together and how their size and placement change from an overhead sign to a door.
      </p>
      <Figure
        n={F.uvaWayGuidelines}
        size="wide"
        caption={
          <>
            We paired the hospital’s colors and the Belizio typeface with landscape and animal icons.
            In this early proposal, 7 West is still in the orange mountains.{" "}
            <a className="j-ref" href="/assets/about/process/detail/uva-wayfinding-identity-board-1600.webp" target="_blank" rel="noopener">
              View the full-size board <span aria-hidden="true">↗</span>
            </a>
          </>
        }
      >
        <Picture
          slug="uva-wayfinding-identity-board"
          alt="Wayfinding design board with type samples, photographs and four rows of signs for the orange mountains, blue forest, purple plains and green river."
        />
      </Figure>
      <p>
        In our signage manual, 7 West shares the purple plains with 7 Central. Look above the
        doors to 7 West and you’ll see a rabbit beside the room numbers, 7167 through 7182.
      </p>
      <p>
        We also planned to connect the signs to augmented reality on phones and smart glasses.
        That plan shaped our choice of colors and the silhouettes we drew. We wanted a child to recognize
        the same purple and the rabbit’s long ears on a screen and above the door.
      </p>
      <Gallery n={F.uvaWaySigns} data={galleries.uvaWaySigns} />
      <ZoneChart n={F.zoneRooms} />

      <h3 id="section-6.8">Choosing landmarks people already know</h3>
      <p>
        What might an older adult recognize on the way back to their room? In {years.observation},
        we drew on familiar coastal views for an observation unit in Pensacola.
      </p>
      <p>
        The boardwalk at Pensacola Beach and the brick arches of Fort Pickens distinguish one
        stretch of rooms from another. At the entrance, animated aircraft cross a view of the
        Naval Air Station under lighting that follows the feel of daylight.
      </p>
      <Gallery n={F.observation} data={galleries.observation} />
      <h3>Placing landmarks along a route</h3>
      <p>
        Three landmarks account for all {roomTotal} patient rooms. The other two appear at a nursing station and an entrance.
      </p>
      <RoomChart n={F.observationRooms} />
      <ProjectLinks ids={["uva-wayfinding", "ash-observation-unit"]} />
    </section>
  );
}

export function InteractionDesign() {
  return (
    <section id="studer" aria-labelledby="interaction">
      <SectionHeading id="interaction" />
      <p id="section-6.6">
        Before we decide what a screen should do, we ask how much time someone has and
        how much they want to do themselves. A film can carry a story while someone rests.
        A tablet lets them stop and explore a detail for as long as they like.
      </p>
      <h3>Timing a story to a visit</h3>
      <p id="shore-to-twilight">
        How long should a submarine voyage last? In a pediatric oncology unit, the answer
        was in the treatment schedule. We timed the film to a 45-minute chemotherapy infusion.
        On screen, a submarine travels past creatures that make their own light.
      </p>
      <p>
        The voyage starts before the film does. Gulls and pelicans greet you at the beach
        by the entrance. The playroom is still close to shore. The corridor and patient rooms
        take you into open water. By the time you reach the Movie Room, you’re deep enough to see the glow.
      </p>

      <h3 id="section-6.3">Drawing the sequence of rooms</h3>
      <p>
        In an earlier design from {years.studerIntensive}, we used ocean depth to distinguish departments.
        Pale blues and bright reef fish marked pediatric intensive care. The water turned a deeper green
        in pre-op and recovery. The drawings below show how we used depth in both layouts.
      </p>
      <Gallery n={F.studerDrawings} data={galleries.studerDrawings} />

      <h3 id="section-6.4">Linking a painted scene to an app</h3>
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

      <h3 id="section-5.8">Designing for a second visit</h3>
      <p>
        We left room to add new underwater scenes for children who come back regularly.
        In a bone marrow transplant unit, a child might see the same wall for weeks.
        How much of the picture should give itself away on the first day?
      </p>
      <p>
        We tucked a family of beavers into tall grass. A child can find them with a tablet,
        or tap a bird in flight to hear its call. The characters also appear in a picture book,
        and the story extends to a mural in the Emergency Department.
      </p>
      <ProjectLinks ids={["sfch-oncology", "sfch-picu-pacu-family", "uva-experience-design"]} />
    </section>
  );
}

export function InclusiveDesign() {
  return (
    <section id="hca" aria-labelledby="inclusion">
      <SectionHeading id="inclusion" />
      <p>
        We trace the whole route to an activity. Can you see it from the entrance?
        Can you reach the controls? Is there a comfortable place to watch and still feel
        part of what’s happening?
      </p>
      <p id="section-7.1">
        In a hospital garden in Savannah, families and care teams wanted children with
        different mobility needs to play together. You can see the boat from the corridor.
        Outside, a path leads to a ramp up to the wheel, with seating in the shade nearby.
      </p>
      <p id="section-7.3">
        We filmed trips along the Savannah River for the screen at the helm. Look down from the screen and there’s
        a wheel and a throttle within reach. Look up and you can see the real garden beyond the rail, planted with
        adagio grass, crepe myrtles and windmill palms.
      </p>
      <Gallery n={F.hcaDrawings} data={galleries.hcaDrawings} />

      <h3 id="section-7.4">Planning for sound and screens before construction</h3>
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

export function VisualIdentity() {
  return (
    <section id="telfair" aria-labelledby="identity">
      <SectionHeading id="identity" />
      <p id="section-8.1">
        We decide which shapes and colors people should recognize on every visit and which
        can change with the story. A circle can frame a painting one season and become a
        porthole the next.
      </p>
      <p>
        At Telfair Children’s Art Museum, the same gallery had to accommodate an Impressionist
        garden and William O. Golding’s maritime drawings. We started with the museum’s initials.
      </p>
      <p id="section-8.3">
        Cut a wedge out of a circle, set it beside a triangle, then add a square with a notch.
        Together they spell CAM, for Children’s Art Museum. We carried
        those shapes and a palette of blue, pink and purple across flags, printed pieces and signs.
      </p>
      <Gallery n={F.telfairIdentity} data={galleries.telfairIdentity} />

      <h3 id="telfair-preview">Turning a construction wall into an invitation</h3>
      <p>
        To promote the opening of the children’s museum, we designed teaser graphics for
        the temporary construction walls outside the galleries. We paired oversized CAM
        letters with messages like “Creativity is underway!” to catch the eye of passing
        families and give them a reason to come back when the doors opened.
      </p>
      <Gallery n={F.telfairPreview} data={galleries.telfairPreview} />

      <h3 id="section-8.4">Testing graphics on a curved wall</h3>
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

      <h3 id="telfair-characters">Using characters to explain an idea</h3>
      <p>
        What color is the water in a pond? Look closely at an Impressionist painting and you might find
        a little pink, a little green and a dozen shades of blue.
      </p>
      <p>
        We created a cast of characters children could relate to and used their stories to introduce ideas
        that can be difficult to explain, from the way light changes color to the marks a painter leaves
        with a brush.
      </p>
      <Figure n={F.telfairCharacters} caption="From early expressions and sketches to a 3D character model.">
        <Picture
          slug="character-child-3d-model-sheet"
          alt="Six facial expressions and two full-length drawings of a girl with a high ponytail, alongside wireframe and color views of her 3D model."
        />
      </Figure>
      <p>
        We also designed the characters with the museum’s marketing in mind, so children could meet
        a familiar face on a poster or an invitation before they ever stepped into the gallery.
      </p>

      <h3 id="section-8.6">Adapting the same shapes to a new exhibition</h3>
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
