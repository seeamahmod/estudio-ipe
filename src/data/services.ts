import type { PhotoName } from "./photos";

export type Service = {
  slug: string;
  /** Label of the tab on the home page */
  tab?: string;
  name: string;
  line: string;
  photo: PhotoName;
  alt: string;
  includes: readonly string[];
  cta: string;
  intro: string;
  stages: readonly { title: string; text: string }[];
  fee: string;
  time: string;
  bring: readonly string[];
  notFor: string;
  questions: readonly { q: string; a: string }[];
  project: string;
};

export const services: readonly Service[] = [
  {
    slug: "private-houses",
    tab: "Houses",
    name: "Private houses",
    line: "Family houses in the city, the countryside and on the coast. We take on six a year so a partner can lead each one personally.",
    photo: "living",
    alt: "Living room facing jungle planting, with leather chairs, a book wall and a concrete ceiling",
    includes: ["Site, sun and wind study", "Concept, permits and full drawings", "Interiors, furniture and gardens", "Site supervision until handover"],
    cta: "Talk about your house",
    intro: "A house starts with a day on the plot. We note where the shade falls, where the wind comes from and which trees were there first. The plan follows from that, and only then the look of the thing.",
    stages: [
      { title: "A day on the plot", text: "Helena or Rafael spends the day with you there, from the first coffee until the light goes." },
      { title: "Three roofs", text: "We show three ways to throw shade on your site, as small models you can take home." },
      { title: "One set of drawings", text: "Architecture, interior and garden on the same sheets, so your builder asks fewer questions." },
    ],
    fee: "8% to 12% of construction cost, fixed per phase",
    time: "8 to 12 months of design, 12 to 18 of building",
    bring: ["The survey of the plot, if you have one", "A list of who will live there", "Photos of rooms you loved as a child"],
    notFor: "If the drawings are needed in six weeks, we are the wrong studio, and we will tell you who might be the right one.",
    questions: [
      { q: "Can we live without air conditioning?", a: "In many Brazilian climates, for most of the year, yes. We study your site first and say clearly if a bedroom will still need a fan or a small unit on the hottest nights." },
      { q: "Do you work with our builder?", a: "Gladly. We meet before the final drawings, so that the details suit the way the crew works." },
    ],
    project: "casa-ipe",
  },
  {
    slug: "housing",
    tab: "Housing",
    name: "Shared housing",
    line: "Small apartment buildings and rows of houses, up to about thirty homes, where every flat gets air from two sides.",
    photo: "vila-upper",
    alt: "White houses with timber slats above a planted lane",
    includes: ["Plot study and number of homes", "Cross ventilation in every flat", "Shared gardens and entrances", "Drawings for sale and for site"],
    cta: "Talk about your building",
    intro: "Good housing is won in the first sketch: how many homes share a stair, and whether each of them has two outside walls. We test that with the numbers of your plot before anyone draws a façade.",
    stages: [
      { title: "Count the homes", text: "How many fit, how many fit well, and what the difference is worth." },
      { title: "Draw one flat", text: "One flat at full size, taped on our studio floor. You walk through it." },
      { title: "Repeat with care", text: "Corner, top floor and garden level get their own plan. The rest repeats, and that keeps the price down." },
    ],
    fee: "By number of homes, fixed per phase",
    time: "10 to 14 months until building starts",
    bring: ["Registration papers of the plot", "Your target price per home", "What you regret about your last building"],
    notFor: "We do not design towers with one window wall and a machine for the rest of the climate.",
    questions: [
      { q: "Does good ventilation cost floor area?", a: "Sometimes a little. A shorter corridor usually wins it back, and we show both plans side by side." },
      { q: "Who looks after the shared garden?", a: "We draw it for the care it will really get, with a watering plan and a list of ten plants at most." },
    ],
    project: "edificio-cobogo",
  },
  {
    slug: "public-spaces",
    tab: "Public spaces",
    name: "Public spaces",
    line: "Squares, schools and small libraries for cities that want people to stay outside, even at two in the afternoon.",
    photo: "pavilion",
    alt: "Low glass pavilion under a wide roof with stone steps in front",
    includes: ["Shade and heat map of the site", "Talks with neighbours and users", "Drawings ready for public tender", "Checks on site and after a year"],
    cta: "Talk about your square",
    intro: "Before we draw a square we sit in it. At eight, at noon and at six. We count who stops, who hurries and where the dogs lie down, because dogs know about shade.",
    stages: [
      { title: "Sit and count", text: "Three days of notes, from school run to night bus." },
      { title: "Test with tape", text: "Chairs, tape and borrowed umbrellas show for one weekend what the plan could do." },
      { title: "Draw for the tender", text: "Clear sheets and quantities, so that offers can be compared." },
    ],
    fee: "Fixed price after the first study",
    time: "9 to 15 months until tender",
    bring: ["The boundary of the site", "Plans of pipes and cables", "Names of three people who use the place every day"],
    notFor: "We say no to fences that close a square at six.",
    questions: [
      { q: "Do you take part in competitions?", a: "One or two a year, when the brief leaves room for trees." },
      { q: "Can the trees stay?", a: "That is where our drawings start. When a tree has to be removed or moved, the city decides, and we prepare the papers with an agronomist or biologist." },
    ],
    project: "praca-coberta",
  },
  {
    slug: "interiors",
    tab: "Interiors",
    name: "Interiors",
    line: "Flats, offices and small shops. We move light and air first, then walls, and only then talk about sofas.",
    photo: "dining-room",
    alt: "Tall dining room with a glass cabinet wall, timber table and chairs",
    includes: ["Light and air survey", "Plans, joinery and lighting", "Materials you can touch first", "Weekly visits during the works"],
    cta: "Talk about your rooms",
    intro: "Most dark flats are not dark. They have a wall in the wrong place. We look for the shortest way from one window to another and clear it, with a structural engineer beside us.",
    stages: [
      { title: "Follow the air", text: "An afternoon with a smoke stick and a light meter." },
      { title: "Touch everything", text: "Samples stay in your rooms for two weeks, in morning and evening light." },
      { title: "Build in order", text: "Pipes, walls, floors, paint. We visit once a week and write a one page note." },
    ],
    fee: "Per square metre, fixed after the survey",
    time: "3 to 5 months of design, 4 to 6 of works",
    bring: ["The floor plan, even a bad one", "The rules of your building", "The one chair that has to stay"],
    notFor: "We do not decorate for a photo shoot and leave.",
    questions: [
      { q: "Do we need an engineer to remove a wall?", a: "You need to know what the wall does. In an apartment building the works also need a technical responsible person and the manager's agreement, so we plan that from the start." },
      { q: "Can you reuse our furniture?", a: "We prefer it. Repair is on the drawing list like any other item." },
    ],
    project: "apartamento-higienopolis",
  },
  {
    slug: "modernist-renovation",
    name: "Modernist renovation",
    line: "Care for houses from the 1950s to the 1970s: new pipes and dry roofs, without losing the lightness.",
    photo: "modernist-house",
    alt: "Low modernist house with a white roof edge, a terrace and an orange lounge chair",
    includes: ["Survey of what is original", "Roof, damp and wiring plan", "Shade that suits the façade", "Contact with heritage offices"],
    cta: "Talk about your old house",
    intro: "These houses got the climate right long before the word became fashionable. Thin roofs, long eaves, open plans. What they need is a dry roof, safe wiring and an architect who can leave things alone.",
    stages: [
      { title: "Read the house", text: "Old drawings, old photos, a ladder and a torch." },
      { title: "Three lists", text: "What stays, what is repaired and what may change." },
      { title: "Roof first", text: "Nothing else starts until the water is out." },
    ],
    fee: "Survey at a fixed price, then per phase",
    time: "2 months for the survey, 6 to 9 of design",
    bring: ["Any original drawing or photo", "The story of the leaks", "The name of the first architect, if known"],
    notFor: "If the plan is to keep the front and demolish the rest, please call someone else.",
    questions: [
      { q: "Is my house protected?", a: "It may be, by the city, the state or the federal heritage office, alone or as part of a neighbourhood. We check that first, because it changes what can be approved." },
      { q: "Can an old thin roof be insulated?", a: "Often from above, together with the new waterproof layer. The edge has to stay slim, and that is the part we draw at full size." },
    ],
    project: "casa-ipe",
  },
  {
    slug: "gardens",
    name: "Gardens and courtyards",
    line: "Planting that shades walls, drinks the rain and looks after itself by the third year.",
    photo: "garden-wall",
    alt: "Garden court with palms, a pale wall with a drawing and broad leaves in front",
    includes: ["Soil, sun and water survey", "Planting plan with native species", "Rain garden and tanks", "Care calendar for three years"],
    cta: "Talk about your garden",
    intro: "Lívia and her team draw the garden at the same time as the house. A tree on the west side does more for a bedroom than a thicker wall, and it costs less.",
    stages: [
      { title: "Dig a hole", text: "Then fill it with water and look at the clock. That tells us more than a brochure." },
      { title: "Plant for shade first", text: "Trees go in before the building starts, wherever the crane allows." },
      { title: "Come back", text: "We visit after the first dry season and after the first heavy rain." },
    ],
    fee: "Fixed price by area",
    time: "2 to 4 months, planting before the rains",
    bring: ["Photos of the plot in the wet and dry months", "The water bill", "Plants from your grandmother's garden"],
    notFor: "We do not draw lawns that need a sprinkler every evening.",
    questions: [
      { q: "Only native plants?", a: "Mostly. Native plants know the rain here, and birds know them. We also use a few guests that do not spread." },
      { q: "When is the best time to plant?", a: "In São Paulo and most of the southeast, at the start of the rainy months, in spring. The rain then does the watering." },
    ],
    project: "casa-patio",
  },
  {
    slug: "climate-study",
    name: "Climate study",
    line: "A short report on sun, wind and rain for a plot you own or want to buy.",
    photo: "sketching",
    alt: "Hand drawing a curved roof beside a white model and samples of materials",
    includes: ["Sun hours for each side", "Wind and rain through the year", "Trees that must stay", "Ten pages, one clear answer"],
    cta: "Ask for a study",
    intro: "Before you buy a plot, find out what it does at three in the afternoon. The study tells you where a house would stand, how deep its roof should be and what to ask the seller.",
    stages: [
      { title: "One visit", text: "Half a day on the plot with a compass, a drone and good shoes." },
      { title: "One week", text: "We combine the notes with public climate files and the rules of the zone." },
      { title: "One talk", text: "Ten pages and an hour with a partner. If the answer is no, we say no." },
    ],
    fee: "Fixed price, taken off the design fee later",
    time: "2 to 3 weeks",
    bring: ["The address or a pin on the map", "What you hope to build", "The asking price"],
    notFor: "It is not a structural or soil report. We can tell you who writes those.",
    questions: [
      { q: "Is this the same as a thermal simulation?", a: "No. It is an early study by hand and with simple tools. For apartment buildings a simulation can follow, and we work with a consultant for that." },
      { q: "Do you study plots outside São Paulo state?", a: "Yes, with travel at cost." },
    ],
    project: "casa-da-encosta",
  },
  {
    slug: "furniture",
    name: "Furniture and joinery",
    line: "Tables, benches and cabinets drawn for one house, then built in small workshops.",
    photo: "cane-bench",
    alt: "Two low timber benches with woven cane seats",
    includes: ["Drawings at full size", "Certified Brazilian timber", "One prototype before the set", "Repair for as long as we exist"],
    cta: "Talk about a table",
    intro: "Bruno draws furniture the way we draw roofs: what does it carry, where does the air go, how do you repair it. Cane and slats are not nostalgia. They are cooler to sit on.",
    stages: [
      { title: "Sit first", text: "We bring three chairs and measure how you sit, not how you should sit." },
      { title: "One prototype", text: "Pine and screws. You use it for a month." },
      { title: "The real one", text: "Made by a workshop we know by first name." },
    ],
    fee: "Per piece, after the prototype",
    time: "2 to 4 months",
    bring: ["The size of the room", "The number of guests at Christmas", "Anything you want us to repair"],
    notFor: "We do not copy famous chairs.",
    questions: [
      { q: "Which timber do you use?", a: "Freijó, tauari and reclaimed peroba, with papers that show where it comes from." },
      { q: "Can I order without building a house?", a: "Yes. A table is a good way to get to know us." },
    ],
    project: "apartamento-higienopolis",
  },
];

export const homeServices = services.filter((s) => s.tab);
export const servicePath = (s: Service) => `/services/${s.slug}`;
export const serviceBySlug = (slug?: string) => services.find((s) => s.slug === slug);
