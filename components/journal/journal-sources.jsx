import { SectionHeading } from "./journal-shared";

function Doi({ id }) {
  return <a href={`https://doi.org/${id}`}>doi.org/{id}</a>;
}

const references = [
  <>
    Alvarsson, J. J., Wiens, S., &amp; Nilsson, M. E. (2010). Stress recovery during exposure to nature sound and environmental noise.{" "}
    <cite>International Journal of Environmental Research and Public Health, 7</cite>(3), 1036-1046. <Doi id="10.3390/ijerph7031036" />
  </>,
  <>
    Arthur, P., &amp; Passini, R. (1992). <cite>Wayfinding: People, signs, and architecture</cite>. McGraw-Hill.
  </>,
  <>
    Beauchemin, K. M., &amp; Hays, P. (1996). Sunny hospital rooms expedite recovery from severe and refractory depressions.{" "}
    <cite>Journal of Affective Disorders, 40</cite>(1-2), 49-51. <Doi id="10.1016/0165-0327(96)00040-7" />
  </>,
  <>
    Berglund, B., Lindvall, T., &amp; Schwela, D. H. (Eds.) (1999). <cite>Guidelines for community noise</cite>. World Health
    Organization.
  </>,
  <>
    Birnie, K. A., Noel, M., Chambers, C. T., Uman, L. S., &amp; Parker, J. A. (2018). Psychological interventions for needle-related
    procedural pain and distress in children and adolescents. <cite>Cochrane Database of Systematic Reviews</cite>, (10), CD005179.{" "}
    <Doi id="10.1002/14651858.CD005179.pub4" />
  </>,
  <>
    Boakes, R. A., Tarrier, N., Barnes, B. W., &amp; Tattersall, M. H. (1993). Prevalence of anticipatory nausea and other side-effects
    in cancer patients receiving chemotherapy. <cite>European Journal of Cancer, 29A</cite>(6), 866-870.{" "}
    <Doi id="10.1016/s0959-8049(05)80427-7" />
  </>,
  <>
    Bower, J., Low, H., Khan, N., Corlette, S. J., Macdonald-Laurs, E., Veysey, A., Gelbart, B., &amp; Masterson, K. (2026). The sound
    environment in the PICU: A scoping review describing sound levels, interventions and patient impacts.{" "}
    <cite>Journal of Paediatrics and Child Health, 62</cite>(10), 1881-1893. <Doi id="10.1111/jpc.70591" />
  </>,
  <>
    Brainard, G. C., Hanifin, J. P., Greeson, J. M., Byrne, B., Glickman, G., Gerner, E., &amp; Rollag, M. D. (2001). Action spectrum
    for melatonin regulation in humans: Evidence for a novel circadian photoreceptor. <cite>Journal of Neuroscience, 21</cite>(16),
    6405-6412. <Doi id="10.1523/JNEUROSCI.21-16-06405.2001" />
  </>,
  <>
    Busch-Vishniac, I. J., West, J. E., Barnhill, C., Hunter, T., Orellana, D., &amp; Chivukula, R. (2005). Noise levels in Johns
    Hopkins Hospital. <cite>Journal of the Acoustical Society of America, 118</cite>(6), 3629-3645. <Doi id="10.1121/1.2118327" />
  </>,
  <>
    Chen, E., Zeltzer, L. K., Craske, M. G., &amp; Katz, E. R. (2000). Children’s memories for painful cancer treatment procedures:
    Implications for distress. <cite>Child Development, 71</cite>(4), 933-947. <Doi id="10.1111/1467-8624.00200" />
  </>,
  <>
    Devlin, A. S. (2014). Wayfinding in healthcare facilities: Contributions from environmental psychology.{" "}
    <cite>Behavioral Sciences, 4</cite>(4), 423-436. <Doi id="10.3390/bs4040423" />
  </>,
  <>
    Eccleston, C., &amp; Crombez, G. (1999). Pain demands attention: A cognitive-affective model of the interruptive function of pain.{" "}
    <cite>Psychological Bulletin, 125</cite>(3), 356-366. <Doi id="10.1037/0033-2909.125.3.356" />
  </>,
  <>
    Falk, J. H., &amp; Dierking, L. D. (2000). <cite>Learning from museums: Visitor experiences and the making of meaning</cite>.
    AltaMira Press.
  </>,
  <>
    Green, M. C., &amp; Brock, T. C. (2000). The role of transportation in the persuasiveness of public narratives.{" "}
    <cite>Journal of Personality and Social Psychology, 79</cite>(5), 701-721. <Doi id="10.1037/0022-3514.79.5.701" />
  </>,
  <>
    Herz, R. S. (2004). A naturalistic analysis of autobiographical memories triggered by olfactory visual and auditory stimuli.{" "}
    <cite>Chemical Senses, 29</cite>(3), 217-224. <Doi id="10.1093/chemse/bjh025" />
  </>,
  <>
    Jamshidi, S., Hashemi, S., &amp; Tran, D. T. (2025). Costs and effects of ineffective wayfinding in US hospitals: A survey of
    hospital staff. <cite>HERD: Health Environments Research &amp; Design Journal, 18</cite>(2), 463-479.{" "}
    <Doi id="10.1177/19375867251317240" />
  </>,
  <>
    Kaplan, S. (1995). The restorative benefits of nature: Toward an integrative framework.{" "}
    <cite>Journal of Environmental Psychology, 15</cite>(3), 169-182. <Doi id="10.1016/0272-4944(95)90001-2" />
  </>,
  <>
    Kazak, A. E., Kassam-Adams, N., Schneider, S., Zelikovsky, N., Alderfer, M. A., &amp; Rourke, M. (2006). An integrative model of
    pediatric medical traumatic stress. <cite>Journal of Pediatric Psychology, 31</cite>(4), 343-355. <Doi id="10.1093/jpepsy/jsj054" />
  </>,
  <>
    Klassen, J. A., Liang, Y., Tjosvold, L., Klassen, T. P., &amp; Hartling, L. (2008). Music for pain and anxiety in children
    undergoing medical procedures: A systematic review of randomized controlled trials. <cite>Ambulatory Pediatrics, 8</cite>(2),
    117-128. <Doi id="10.1016/j.ambp.2007.12.005" />
  </>,
  <>
    Koller, D., &amp; Goldman, R. D. (2012). Distraction techniques for children undergoing procedures: A critical review of pediatric
    research. <cite>Journal of Pediatric Nursing, 27</cite>(6), 652-681. <Doi id="10.1016/j.pedn.2011.08.001" />
  </>,
  <>
    Lambert, V., Boylan, P., Boran, L., Hicks, P., Kirubakaran, R., Devane, D., &amp; Matthews, A. (2020). Virtual reality distraction
    for acute pain in children. <cite>Cochrane Database of Systematic Reviews</cite>, (10), CD010686.{" "}
    <Doi id="10.1002/14651858.CD010686.pub2" />
  </>,
  <>
    Lambert, V., Coad, J., Hicks, P., &amp; Glacken, M. (2014). Young children’s perspectives of ideal physical design features for
    hospital-built environments. <cite>Journal of Child Health Care, 18</cite>(1), 57-71. <Doi id="10.1177/1367493512473852" />
  </>,
  <>
    Lehrner, J., Marwinski, G., Lehr, S., Johren, P., &amp; Deecke, L. (2005). Ambient odors of orange and lavender reduce anxiety and
    improve mood in a dental office. <cite>Physiology &amp; Behavior, 86</cite>(1-2), 92-95.{" "}
    <Doi id="10.1016/j.physbeh.2005.06.031" />
  </>,
  <>
    Lynch, K. (1960). <cite>The image of the city</cite>. Technology Press and Harvard University Press.
  </>,
  <>
    Morag, I., Xiao, Y. T., &amp; Bruschettini, M. (2024). Cycled light in the intensive care unit for preterm and low birth weight
    infants. <cite>Cochrane Database of Systematic Reviews</cite>, (12), CD006982. <Doi id="10.1002/14651858.CD006982.pub5" />
  </>,
  <>
    Nanda, U., Chanaud, C. M., Brown, L., Hart, R., &amp; Hathorn, K. (2009). Pediatric art preferences: Countering the
    “one-size-fits-all” approach. <cite>HERD: Health Environments Research &amp; Design Journal, 2</cite>(4), 46-61.{" "}
    <Doi id="10.1177/193758670900200403" />
  </>,
  <>
    Noel, M., Chambers, C. T., McGrath, P. J., Klein, R. M., &amp; Stewart, S. H. (2012). The influence of children’s pain memories on
    subsequent pain experience. <cite>Pain, 153</cite>(8), 1563-1572. <Doi id="10.1016/j.pain.2012.02.020" />
  </>,
  <>
    Olins, W. (1989). <cite>Corporate identity: Making business strategy visible through design</cite>. Thames and Hudson.
  </>,
  <>
    Park, J. G. (2009). Color perception in pediatric patient room design: Healthy children vs. pediatric patients.{" "}
    <cite>HERD: Health Environments Research &amp; Design Journal, 2</cite>(3), 6-28. <Doi id="10.1177/193758670900200302" />
  </>,
  <>
    Pati, D., &amp; Nanda, U. (2011). Influence of positive distractions on children in two clinic waiting areas.{" "}
    <cite>HERD: Health Environments Research &amp; Design Journal, 4</cite>(3), 124-140. <Doi id="10.1177/193758671100400310" />
  </>,
  <>
    Redelmeier, D. A., &amp; Kahneman, D. (1996). Patients’ memories of painful medical treatments: Real-time and retrospective
    evaluations of two minimally invasive procedures. <cite>Pain, 66</cite>(1), 3-8. <Doi id="10.1016/0304-3959(96)02994-6" />
  </>,
  <>
    Romito, B., Jewell, J., Jackson, M., AAP Committee on Hospital Care, &amp; Association of Child Life Professionals (2021). Child
    life services. <cite>Pediatrics, 147</cite>(1), e2020040261. <Doi id="10.1542/peds.2020-040261" />
  </>,
  <>
    Sanders, E. B.-N., &amp; Stappers, P. J. (2008). Co-creation and the new landscapes of design. <cite>CoDesign, 4</cite>(1), 5-18.
  </>,
  <>
    Sherman, S. A., Varni, J. W., Ulrich, R. S., &amp; Malcarne, V. L. (2005). Post-occupancy evaluation of healing gardens in a
    pediatric cancer center. <cite>Landscape and Urban Planning, 73</cite>(2-3), 167-183.{" "}
    <Doi id="10.1016/j.landurbplan.2004.11.013" />
  </>,
  <>
    Shostack, G. L. (1984). Designing services that deliver. <cite>Harvard Business Review, 62</cite>(1), 133-139.
  </>,
  <>
    Tofle, R. B., Schwarz, B., Yoon, S.-Y., &amp; Max-Royale, A. (2004). <cite>Color in healthcare environments</cite>. Coalition for
    Health Environments Research.
  </>,
  <>
    Ulrich, R. S. (1984). View through a window may influence recovery from surgery. <cite>Science, 224</cite>(4647), 420-421.{" "}
    <Doi id="10.1126/science.6143402" />
  </>,
  <>
    Ulrich, R. S. (1991). Effects of interior design on wellness: Theory and recent scientific research.{" "}
    <cite>Journal of Health Care Interior Design, 3</cite>, 97-109.
  </>,
  <>
    Ulrich, R. S., Zimring, C., Zhu, X., DuBose, J., Seo, H.-B., Choi, Y.-S., Quan, X., &amp; Joseph, A. (2008). A review of the
    research literature on evidence-based healthcare design. <cite>HERD: Health Environments Research &amp; Design Journal, 1</cite>(3),
    61-125. <Doi id="10.1177/193758670800100306" />
  </>,
  <>
    U.S. Department of Justice (2010). <cite>2010 ADA Standards for Accessible Design</cite>, section 703.4.1.
  </>,
  <>
    von Baeyer, C. L., Marche, T. A., Rocha, E. M., &amp; Salmon, K. (2004). Children’s memory for pain: Overview and implications for
    practice. <cite>The Journal of Pain, 5</cite>(5), 241-249. <Doi id="10.1016/j.jpain.2004.05.001" />
  </>,
  <>
    Walch, J. M., Rabin, B. S., Day, R., Williams, J. N., Choi, K., &amp; Kang, J. D. (2005). The effect of sunlight on postoperative
    analgesic medication use: A prospective study of patients undergoing spinal surgery. <cite>Psychosomatic Medicine, 67</cite>(1),
    156-163. <Doi id="10.1097/01.psy.0000149258.42508.70" />
  </>,
  <>
    Weisman, G. D. (1981). Evaluating architectural legibility: Way-finding in the built environment.{" "}
    <cite>Environment and Behavior, 13</cite>(2), 189-204.
  </>,
  <>
    Whitehouse, S., Varni, J. W., Seid, M., Cooper-Marcus, C., Ensberg, M. J., Jacobs, J. R., &amp; Mehlenbeck, R. S. (2001).
    Evaluating a children’s hospital garden environment: Utilization and consumer satisfaction.{" "}
    <cite>Journal of Environmental Psychology, 21</cite>(3), 301-314. <Doi id="10.1006/jevp.2001.0224" />
  </>,
];

export function Reading() {
  return (
    <section aria-labelledby="reading">
      <SectionHeading id="reading" />
      <p>
        A study can prompt us to look at a doorway differently. It can’t tell us how a particular family felt
        walking through it. These are some of the questions behind the work. The studies below didn’t measure clinical
        outcomes in the spaces shown here.
      </p>
      <details className="j-notebook">
        <summary>What do children notice about a hospital?</summary>
        <p>
          In <a className="j-ref" href="https://pubmed.ncbi.nlm.nih.gov/23423998/">Veronica Lambert’s study</a>,
          55 children aged five to eight used art to describe their ideal hospital. They raised questions of
          personal space and access. We think about both when we draw a room. Where can a family sit together?
          Where can a child be alone for a while?
        </p>
        <p>
          Age matters, too. <a className="j-ref" href="https://pubmed.ncbi.nlm.nih.gov/21165841/">Upali Nanda and colleagues</a>{" "}
          found that the pictures younger children liked could be quite different from those older children chose.
          That’s a useful question to bring to the first review of a mural.
        </p>
      </details>
      <details className="j-notebook">
        <summary>What might a child remember on the next visit?</summary>
        <p>
          In a <a className="j-ref" href="https://pubmed.ncbi.nlm.nih.gov/22560288/">laboratory study by Melanie Noel and colleagues</a>,
          a child’s memory of pain predicted their next pain rating better than their original rating did.
          The study didn’t test the design of a room.
        </p>
        <p>
          A <a className="j-ref" href="https://pubmed.ncbi.nlm.nih.gov/30284240/">Cochrane review of needle procedures</a>{" "}
          brought together 59 trials. Of those, 32 studied distraction. Some children reported less pain and distress,
          though the evidence was of low or very low certainty. We can offer a child a choice of what to watch
          during treatment. We can’t say what effect our film has on pain.
        </p>
      </details>
      <details className="j-notebook">
        <summary>How do you find a garden you don’t know is there?</summary>
        <p>
          At a children’s hospital in San Diego, <a className="j-ref" href="https://doi.org/10.1006/jevp.2001.0224">Sandra Whitehouse and colleagues</a>{" "}
          found that most family members they surveyed in the hospital didn’t know about its garden.
          People who used it wanted more for children to do there. That makes us look at a garden twice,
          first from the corridor and then from the path.
        </p>
        <p>
          Kevin Lynch’s <cite>The Image of the City</cite> gives us words for what we see along the way.
          A path leads somewhere, an edge separates places, a district has a character of its own, a node
          brings paths together and a landmark helps you get your bearings. In Savannah the boat is the landmark.
        </p>
      </details>
      <details className="j-notebook">
        <summary>How do we choose the light, sound and color?</summary>
        <p>
          In the playroom, <a className="j-ref" href="#playroom-light">light marks the time of day</a>. The central seating area has gentle sounds,
          while movement changes the sounds in the active parts of the room. In the corridors we use
          color to help people tell one unit from another.
        </p>
        <p>
          We’re careful about applying research across settings. Studies of sunlight in adult hospital rooms
          tell us little about a playroom. Even in neonatal care, a{" "}
          <a className="j-ref" href="https://doi.org/10.1002/14651858.CD006982.pub5">review of 20 studies</a>{" "}
          found considerable uncertainty about the effects of cycling light. Research on music during procedures
          asks a different question from how loud a waiting room should be. And studies of scent in adults
          don’t tell us how children will remember a hospital.
        </p>
      </details>
      <details className="j-notebook" id="notes-title">
        <summary>About the drawings and project dates</summary>
        <p>
          We drew these stories from FREN’s portfolio, project files and <a className="j-ref" href="/projects">project list</a>.
          The studio dates this work to 2018. The earliest dated projects here are from 2019. The dates above
          each story span the projects we’ve grouped together, with the Pensacola projects grouped under Ascension Sacred Heart.
        </p>
        <p>
          For this journal, we trimmed margins and page numbers from FREN’s drawings, lightened
          the background of one research table and added numbered markers to point out details.
        </p>
        <p>
          The playroom lighting dial repeats 3 PM. We’ve labeled the later mark “Before 6:00 PM” to show
          its position without guessing an exact time.
        </p>
        <p>
          For UVA’s wayfinding story, we compared the seventh-floor entrance proposal and mural studies with
          the sign drawings and photographs of the finished doors. The animal key comes from page 13 of FREN’s{" "}
          <cite>Wayfinding and Signage Standards Manual</cite> (April 2022). The 7 Central signs and the identity
          board disagree on the last room number, so the chart follows the proposed signs.
        </p>
        <p>
          The lighthouse sketch and print proof show a Pensacola landmark. We’ve included them with{" "}
          <em>Above the Bay</em> for context. The plan doesn’t confirm whether or where that mural was installed.
        </p>
      </details>
      <details className="j-notebook" id="references-title">
        <summary>Full reading list ({references.length})</summary>
        <ul className="j-refs">
          {references.map((reference, index) => (
            <li key={index}>{reference}</li>
          ))}
        </ul>
      </details>
    </section>
  );
}
