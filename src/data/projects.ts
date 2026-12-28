import type { Fact } from "../components/ui";
import type { CityId, Facade } from "../lib/shade";
import type { PhotoName } from "./photos";

export const types = ["House", "Housing", "Public space", "Interior"] as const;
export const strategies = ["Deep roof", "Cross ventilation", "Screens", "Courtyard and water"] as const;

export type Project = {
  slug: string;
  name: string;
  /** Small label on the card, without the year */
  kind: string;
  year: number;
  type: (typeof types)[number];
  strategy: (typeof strategies)[number];
  place: string;
  /** Shorter place for the hero switcher */
  short?: string;
  state: string;
  photo: PhotoName;
  /** Object position on cards, when the middle would cut the building */
  cardPosition?: string;
  hero?: PhotoName;
  alt: string;
  /** One or two sentences for cards */
  line: string;
  facts: readonly [Fact, Fact, Fact];
  intro: string;
  climate: string;
  shade: string;
  /** Roof edge and wall used for the noon shade drawing, in metres */
  section: { city: CityId; facade: Facade; roof: number; wall: number; note: string };
  materials: readonly { name: string; why: string }[];
  planting: readonly string[];
  lesson: string;
  gallery: readonly { photo: PhotoName; alt: string; caption: string }[];
};

export const projects: readonly Project[] = [
  {
    slug: "casa-ipe",
    name: "Casa Ipê",
    kind: "City house",
    year: 2022,
    type: "House",
    strategy: "Deep roof",
    place: "Alto de Pinheiros, São Paulo",
    short: "Alto de Pinheiros, SP",
    state: "São Paulo",
    photo: "casa-ipe",
    hero: "hero-casa-ipe",
    alt: "Low concrete house with a deep roof beside a pool, under a yellow ipê in flower",
    line: "One long concrete roof, a garden on both sides and the old ipê that decided where everything went.",
    facts: [{ label: "Area", value: "380 m²" }, { label: "Built", value: "2022" }, { label: "Cooling", value: "Passive only" }],
    intro: "The plot came with a grown ipê in the wrong place: exactly where a house would normally stand. We moved the house. The plan bends around the root zone, and the living room looks straight at the trunk.",
    climate: "São Paulo sits high and mild, but a summer afternoon can still bake a room with a west window. Rain arrives hard and late in the day.",
    shade: "The roof reaches 2.4 metres past the glass on the garden side. In summer it keeps direct sun off the sliding doors all day. In June the low sun slips underneath and warms the concrete floor.",
    section: { city: "sao-paulo", facade: "north", roof: 2.4, wall: 2.9, note: "The garden side faces north, where the winter sun stands." },
    materials: [
      { name: "Board-marked concrete", why: "Heavy enough to stay cool until evening. The boards were reused for the garden fence." },
      { name: "Freijó joinery", why: "A light Brazilian timber for doors and shelves, kept dry by the roof." },
      { name: "Polished screed floor", why: "One surface from kitchen to terrace, easy to sweep after rain." },
    ],
    planting: ["Yellow ipê, the original tree", "Jerivá palms along the street wall", "Heliconias at the pool", "Ferns under the roof edge"],
    lesson: "We should have ordered the gutters one size larger. The first January storm proved it, and they were changed the same month.",
    gallery: [
      { photo: "living", alt: "Living room with leather chairs, a book wall and glass doors open to dense planting", caption: "The living room has no curtain. The garden and the roof do that work." },
      { photo: "ipe-tree", alt: "Branches of a yellow ipê in full flower above a concrete roof edge", caption: "The ipê flowers when its leaves are gone, in the dry months." },
    ],
  },
  {
    slug: "casa-trancoso",
    name: "Casa Trancoso",
    kind: "Beach house",
    year: 2024,
    type: "House",
    strategy: "Cross ventilation",
    place: "Trancoso, Bahia",
    short: "Bahia",
    state: "Bahia",
    photo: "trancoso",
    hero: "hero-trancoso",
    alt: "Two storey beach house under a thatched roof with a hammock on the veranda, between coconut palms",
    line: "A family house under one huge thatched roof, open on all sides to the sea breeze and the coconut palms.",
    facts: [{ label: "Area", value: "420 m²" }, { label: "Built", value: "2024" }, { label: "Cooling", value: "Passive only" }],
    intro: "Juliana asked for a house where nobody ever closes a door. The ground floor is one long veranda with a kitchen in it. Bedrooms sit above, tucked under the thatch, where the breeze is strongest.",
    climate: "The south coast of Bahia is warm all year and humid. There is little to gain from thick walls here. Moving air is what makes a night comfortable.",
    shade: "The thatched roof comes down low and reaches over the whole veranda. Walls between rooms stop short of the ceiling, so air crosses the house from the sea side to the garden side.",
    section: { city: "trancoso", facade: "north", roof: 3.6, wall: 3, note: "The long veranda opens to the north and catches the breeze from the east." },
    materials: [
      { name: "Thatch, laid by a local crew", why: "It breathes, it is quiet in the rain and it can be repaired one strip at a time." },
      { name: "Certified eucalyptus posts", why: "Treated round timber, light to carry on a sand road." },
      { name: "Lime plaster", why: "It copes with salt and damp better than most paints." },
    ],
    planting: ["Coconut palms that were already there", "Bougainvillea on the lane", "Bromeliads under the palms", "Lawn only where children play"],
    lesson: "Metal and sea air do not get along. Every hinge that was not marine grade had to be changed after the first year.",
    gallery: [
      { photo: "trancoso-hammock", alt: "Rope hammock between two palms on sand", caption: "The best room of the house has no walls." },
      { photo: "palm-shadow", alt: "Shadow of palm leaves on a pale plaster wall", caption: "Lime plaster shows the time of day." },
    ],
  },
  {
    slug: "edificio-cobogo",
    name: "Edifício Cobogó",
    kind: "Apartment building",
    year: 2021,
    type: "Housing",
    strategy: "Screens",
    place: "Vila Madalena, São Paulo",
    short: "Vila Madalena, SP",
    state: "São Paulo",
    photo: "cobogo",
    cardPosition: "50% 14%",
    hero: "hero-cobogo",
    alt: "Apartment building with white cobogó screens and planted balconies between street trees",
    line: "Twelve flats behind two white cobogó towers, with balconies deep enough to eat dinner on.",
    facts: [{ label: "Homes", value: "12" }, { label: "Built", value: "2021" }, { label: "Cooling", value: "Screens" }],
    intro: "The street front faces west, the hardest side of any building in São Paulo. Instead of dark glass we built two towers of cobogó blocks and put stairs, laundries and bathrooms behind them.",
    climate: "A west front gets the low afternoon sun when the day is already warm. A roof edge cannot stop that sun. A screen can.",
    shade: "The blocks are cast 12 centimetres deep, so late sun lands inside the block and not on the wall behind. Air still passes, and the laundry dries. Planted balconies shade the glass between the towers.",
    section: { city: "sao-paulo", facade: "south", roof: 1.8, wall: 2.8, note: "The south side at the back only needs a short balcony edge." },
    materials: [
      { name: "Cast cobogó, one mould", why: "One block, turned four ways, gives the whole pattern." },
      { name: "Exposed concrete slabs", why: "The slab edge is the planter and the sunshade in one." },
      { name: "Pine shutters", why: "Residents slide them. No motor, no remote control." },
    ],
    planting: ["Hanging ferns on every balcony", "Heartleaf philodendron on the rails", "Two street trees kept from the old plot"],
    lesson: "Watering six floors of planters by hand did not last a summer. A drip line from the rain tank now does it.",
    gallery: [
      { photo: "cobogo-balconies", alt: "Three stacked balconies with trailing plants in evening light", caption: "The planters are part of the slab, so nobody can remove them." },
      { photo: "cobogo-wall", alt: "Pale concrete screen wall with rounded square openings", caption: "A test wall stood in our yard for a year before we chose the block." },
    ],
  },
  {
    slug: "praca-coberta",
    name: "Praça Coberta",
    kind: "Public space",
    year: 2023,
    type: "Public space",
    strategy: "Deep roof",
    place: "Campinas, São Paulo",
    short: "Campinas, SP",
    state: "São Paulo",
    photo: "praca",
    hero: "hero-praca",
    alt: "Wide concrete canopy with a round opening for a palm, people on benches and children playing football in the shade",
    line: "A 60 metre concrete canopy that turned a hot parking lot into the shadiest square in the city.",
    facts: [{ label: "Area", value: "2,800 m²" }, { label: "Built", value: "2023" }, { label: "Visitors", value: "3,000 a week" }],
    intro: "The brief asked for benches and a fountain. We asked for the parking lot next door as well. The result is one big roof with a small library, a kiosk, and a floor smooth enough for football.",
    climate: "Campinas has hot, wet summers and dry winters. Dark asphalt stored the heat of the day and gave it back after sunset, when people wanted to sit outside.",
    shade: "The canopy covers most of the square. Round openings let four grown trees pass through and let warm air out. Pale paving and planted beds took the place of asphalt.",
    section: { city: "campinas", facade: "north", roof: 6, wall: 4.6, note: "The canopy runs far past the library glass on the north side." },
    materials: [
      { name: "Post-tensioned concrete", why: "Few columns, so the floor stays free for play and for markets." },
      { name: "Pale granite paving", why: "Cooler underfoot than asphalt and easy to replace stone by stone." },
      { name: "Timber louvres", why: "They shade the library from the side." },
    ],
    planting: ["Four mature trees kept in place", "Jerivá palms in the round openings", "Philodendron beds along the benches"],
    lesson: "The football was not in the drawings. We moved two benches after the opening because the children had already chosen the pitch.",
    gallery: [
      { photo: "shaded-bench", alt: "Long timber bench against a plaster wall with slanted shade", caption: "Every bench stands in the shade at three in the afternoon." },
      { photo: "forest-walk", alt: "Narrow timber path through dense palms and ferns", caption: "The planted edge hides the car park that is left." },
    ],
  },
  {
    slug: "casa-da-encosta",
    name: "Casa da Encosta",
    kind: "Forest house",
    year: 2020,
    type: "House",
    strategy: "Cross ventilation",
    place: "Ubatuba, São Paulo",
    state: "São Paulo",
    photo: "encosta",
    alt: "Two storey house with timber screens and long balconies among large palm leaves",
    line: "Two open floors lifted off a wet hillside, so that rain, roots and small animals pass below.",
    facts: [{ label: "Area", value: "290 m²" }, { label: "Built", value: "2020" }, { label: "Cooling", value: "Breeze and fans" }],
    intro: "Ubatuba is known for its rain. The house stands on eight feet of concrete and touches the slope as little as it can. You arrive on a dry path and never meet the mud.",
    climate: "The coast below the Serra do Mar is humid and gets heavy rain, above all in summer. Things that stay wet grow mould. Everything has to dry quickly.",
    shade: "Balconies on both long sides keep sun and slanting rain off the glass. The timber screens slide, so the house can stay open during a storm.",
    section: { city: "ubatuba", facade: "north", roof: 2.4, wall: 2.7, note: "The balcony looks north over the valley." },
    materials: [
      { name: "Concrete feet", why: "Eight small foundations, dug by hand, so no big tree had to go." },
      { name: "Cumaru decking", why: "A dense certified hardwood that can stand in the rain." },
      { name: "Metal roof with an air gap", why: "The gap lets hot air out and softens the noise of the rain." },
    ],
    planting: ["The forest, left alone", "Calatheas and ferns under the balcony", "Heliconias along the path"],
    lesson: "We drew a gravel drive. The first summer washed it away. It is now two strips of concrete with grass between them.",
    gallery: [
      { photo: "encosta-steps", alt: "Stone steps between timber walls and glass, with forest beyond", caption: "The dry way in, under the upper floor." },
      { photo: "encosta-bedroom", alt: "Bedroom with a low timber bed, tall timber windows and plants", caption: "Bedrooms open on two sides so air can cross the bed." },
    ],
  },
  {
    slug: "escola-das-mangueiras",
    name: "Escola das Mangueiras",
    kind: "Public school",
    year: 2019,
    type: "Public space",
    strategy: "Cross ventilation",
    place: "Recife, Pernambuco",
    state: "Pernambuco",
    photo: "escola",
    alt: "Curved concrete ramp with red, orange and yellow panels beside a flowering tree",
    line: "A school for 320 children where the corridor is a shaded ramp and every classroom has two open sides.",
    facts: [{ label: "Area", value: "3,100 m²" }, { label: "Built", value: "2019" }, { label: "Pupils", value: "320" }],
    intro: "Teachers told us that the old classrooms were empty of attention after eleven, because of the heat. So the first drawing was not a room. It was a line that showed the wind from the east.",
    climate: "Recife is close to the equator: warm by day, warm by night, with a steady breeze from the sea. The task is to shade everything and to let the breeze through.",
    shade: "Classrooms are one room deep, with louvres on both sides. The ramp wraps the outside and shades the walls. Coloured panels throw soft light on the floor and tell children which level they are on.",
    section: { city: "recife", facade: "north", roof: 2.5, wall: 3.2, note: "The ramp works as the roof edge of the classrooms below." },
    materials: [
      { name: "Concrete ramp", why: "Shade, access and playground in one structure." },
      { name: "Painted steel panels", why: "Each floor has its colours, fixed with bolts and easy to change." },
      { name: "Clay floor tiles", why: "Made nearby, cool under bare feet." },
    ],
    planting: ["Two old mango trees that named the school", "Passion fruit on the kitchen fence", "A bed for each class"],
    lesson: "The loudest place in the building was the ramp. Cork strips under the handrail helped more than any ceiling panel.",
    gallery: [
      { photo: "escola-corridor", alt: "Covered school walkway with brightly coloured columns", caption: "Colour helps the smallest ones to find their door." },
      { photo: "slats", alt: "Timber louvres casting striped light on a wall and a plant", caption: "Louvres stay open in the rain because they point down." },
    ],
  },
  {
    slug: "vila-jabuticaba",
    name: "Vila Jabuticaba",
    kind: "Row houses",
    year: 2022,
    type: "Housing",
    strategy: "Screens",
    place: "Belo Horizonte, Minas Gerais",
    state: "Minas Gerais",
    photo: "vila",
    alt: "White row house with timber slats on the upper floor above a planted front garden",
    line: "Nine row houses along one planted lane, each with a slatted upper floor and a tree of its own.",
    facts: [{ label: "Homes", value: "9" }, { label: "Built", value: "2022" }, { label: "Cooling", value: "Slats and cross air" }],
    intro: "The developer had permission for six big houses with nine garages. We proposed nine smaller houses, a shared lane and cars at the entrance. All nine sold to families with children.",
    climate: "Belo Horizonte is warm by day and fresher at night, with a dry winter. Houses here do well when they close up at noon and open wide after sunset.",
    shade: "Upper floors push out over the front doors and shade them. The slats in front of the bedrooms tilt by hand: closed at noon, open at night.",
    section: { city: "belo-horizonte", facade: "north", roof: 1.6, wall: 2.6, note: "The upper floor reaches out over the entrance." },
    materials: [
      { name: "White render on block", why: "Simple to build, simple to repair, and it reflects the sun." },
      { name: "Tauari slats", why: "Short pieces, so a broken one costs little." },
      { name: "Concrete stepping slabs", why: "Rain goes into the ground between them." },
    ],
    planting: ["One jabuticabeira for each house", "Ferns and philodendron along the lane", "Bougainvillea at the gate"],
    lesson: "The shared lane needed rules. A page written by the residents works better than the one we wrote.",
    gallery: [
      { photo: "vila-path", alt: "Curved lane between white houses with yellow green walls and low planting", caption: "Cars stop at the gate. The lane belongs to bicycles." },
      { photo: "vila-upper", alt: "Upper floor of a white house with timber slats among trees", caption: "House number nine sits at the top of the slope." },
    ],
  },
  {
    slug: "biblioteca-do-lago",
    name: "Biblioteca do Lago",
    kind: "Public library",
    year: 2018,
    type: "Public space",
    strategy: "Courtyard and water",
    place: "Brasília, Distrito Federal",
    state: "Distrito Federal",
    photo: "biblioteca",
    alt: "Library shelves behind a long glass wall, reflected in a green pool under a concrete beam",
    line: "A reading room beside a shallow pool that takes the edge off the dry season.",
    facts: [{ label: "Area", value: "1,900 m²" }, { label: "Built", value: "2018" }, { label: "Cooling", value: "Water and shade" }],
    intro: "In the dry months the air in Brasília can feel like paper. The library turns its long side to a pool instead of a lawn, and people read on the steps with their feet almost in the water.",
    climate: "The central plateau has a wet summer and a long dry winter with warm days and cool nights. When the air is dry, water that evaporates cools it.",
    shade: "A deep concrete beam shades the glass from above. Air crosses the pool before it enters through low vents, and leaves again under the roof.",
    section: { city: "brasilia", facade: "south", roof: 2.8, wall: 3.6, note: "The reading room faces south, away from the winter sun." },
    materials: [
      { name: "Concrete beam, 40 metres", why: "It carries the roof and draws the shade line on the books." },
      { name: "Green stone in the pool", why: "It hides leaves and dust between two cleanings." },
      { name: "Plywood shelves", why: "Built by a local joiner, repaired by the librarians." },
    ],
    planting: ["Grasses that turn gold in August", "Two ipês at the entrance", "Papyrus in the filter bed"],
    lesson: "Books and humidity need distance. The rare shelves moved to the dry side after the first rainy season.",
    gallery: [
      { photo: "biblioteca-hall", alt: "Dim hall with a timber ceiling and light falling through a slanted glass front", caption: "The entrance hall is dark on purpose, so your eyes can rest." },
      { photo: "pavilion", alt: "Low glass pavilion under a wide roof, with stone steps and trees", caption: "The café pavilion uses the same roof, at half the size." },
    ],
  },
  {
    slug: "casa-patio",
    name: "Casa Pátio",
    kind: "Courtyard house",
    year: 2023,
    type: "House",
    strategy: "Courtyard and water",
    place: "Goiânia, Goiás",
    state: "Goiás",
    photo: "patio",
    alt: "Courtyard with a tree, a small dark pool and stone slabs in patterned shade",
    line: "A closed face to the street, and inside it a courtyard with one tree, a pool and a moving pattern of shade.",
    facts: [{ label: "Area", value: "340 m²" }, { label: "Built", value: "2023" }, { label: "Cooling", value: "Courtyard and pool" }],
    intro: "The neighbours are close and the street is loud. So the house looks inwards. Every room, even the pantry, has a view of the same tree.",
    climate: "Goiânia has a rainy summer and months without rain in winter. Days are hot, nights are cooler, and the ground stays warm for a long time.",
    shade: "Timber beams lie across part of the courtyard and draw stripes that move with the hours. At night the court collects cool air and the bedrooms open to it.",
    section: { city: "goiania", facade: "north", roof: 2.2, wall: 2.8, note: "The gallery around the court is the roof edge." },
    materials: [
      { name: "Pale concrete", why: "The same colour on walls and floor makes the court feel larger." },
      { name: "Itaúba beams", why: "They weather to grey and need no varnish." },
      { name: "Black stone in the pool", why: "It turns still water into a mirror for the tree." },
    ],
    planting: ["One light-crowned tree in the middle", "Ferns in the wettest corner", "Peanut grass between the slabs"],
    lesson: "The first tree was too large for the crane. The second one, smaller and cheaper, caught up in three rainy seasons.",
    gallery: [
      { photo: "patio-corridor", alt: "Open corridor with concrete columns and timber beams beside planting", caption: "The gallery is the hallway of the house, and it needs no lamp before evening." },
      { photo: "patio-deck", alt: "Timber deck with two woven chairs beside a dark pool and dense planting", caption: "The back garden, for the hours after five." },
    ],
  },
  {
    slug: "apartamento-higienopolis",
    name: "Apartamento Higienópolis",
    kind: "Apartment",
    year: 2025,
    type: "Interior",
    strategy: "Cross ventilation",
    place: "Higienópolis, São Paulo",
    state: "São Paulo",
    photo: "apartamento",
    alt: "Bright living room with green cushioned timber armchairs, a low table and large plants",
    line: "A 1962 flat with its corridor removed, so that air runs from the street trees to the kitchen window.",
    facts: [{ label: "Area", value: "165 m²" }, { label: "Built", value: "2025" }, { label: "Cooling", value: "Cross air" }],
    intro: "The flat had good bones and a long dark corridor. We took out two walls that carried nothing, kept the parquet, and gave the kitchen the window it always deserved.",
    climate: "On the fourth floor the street trees do most of the shading. What the flat lacked was a way out for warm air.",
    shade: "New shutters fold flat against the wall in winter. In summer they close to a hand's width and keep the air moving behind the sun.",
    section: { city: "sao-paulo", facade: "north", roof: 0.6, wall: 2.6, note: "An older window hood of 60 centimetres. It helps in summer, the trees do the rest." },
    materials: [
      { name: "Original peroba parquet", why: "Sanded once and oiled. A new floor could not be better." },
      { name: "Cast concrete worktop", why: "Poured in place, with the drainer in the same piece." },
      { name: "Linen and cane", why: "Fabrics that let air through on a warm evening." },
    ],
    planting: ["Philodendrons in the living room", "Herbs in the kitchen window", "A passion fruit on the service balcony"],
    lesson: "Old buildings have old pipes. We now open the bathroom wall before we quote, not after.",
    gallery: [
      { photo: "apartamento-kitchen", alt: "Kitchen corner with copper pans, a dark worktop and a deep window", caption: "The kitchen window, twice its old size." },
      { photo: "apartamento-living", alt: "Open room with timber kitchen cabinets, concrete walls and a grey sofa", caption: "The workroom, before the plants moved in." },
    ],
  },
];

export const projectPath = (p: Project) => `/projects/${p.slug}`;
export const projectBySlug = (slug?: string) => projects.find((p) => p.slug === slug);

/** The hero switcher shows the first four. */
export const featured = projects.slice(0, 4);

/** The two rows on the home page step through these pairs. The first pair is the design. */
const bySlug = (slug: string) => projectBySlug(slug)!;
export const homePairs = [
  ["casa-trancoso", "praca-coberta"],
  ["casa-ipe", "edificio-cobogo"],
  ["casa-da-encosta", "escola-das-mangueiras"],
  ["vila-jabuticaba", "biblioteca-do-lago"],
  ["casa-patio", "apartamento-higienopolis"],
].map(([a, b]) => [bySlug(a), bySlug(b)] as const);
