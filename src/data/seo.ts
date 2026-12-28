import { faqGroups } from "./faq";
import { articlePath, articles } from "./journal";
import { projectPath, projects } from "./projects";
import { servicePath, services } from "./services";

export const site = {
  name: "Estúdio Ipê",
  lang: "en",
  dir: "ltr" as "ltr" | "rtl",
  locale: "en_US",
  /** 1200x630 share image in /public */
  image: "/og.jpg",
};

export type PageMeta = {
  path: string;
  /** Unique topic, main keyword first. The site name is added in front, 30 to 60 characters together. */
  title: string;
  /** Unique, 110 to 160 characters */
  description: string;
  noindex?: boolean;
  /** Extra JSON-LD objects (FAQPage, Article, Service). Breadcrumbs are added automatically. */
  jsonLd?: object[];
};

const context = "https://schema.org";

const projectText: Record<string, string> = {
  "casa-ipe": "A long concrete roof, a pool and a yellow ipê that decided the plan: a passive house in Alto de Pinheiros, São Paulo, with its noon shade drawn.",
  "casa-trancoso": "A beach house in Trancoso, Bahia, under one thatched roof. How low eaves and open walls keep a family cool with nothing but the sea breeze.",
  "edificio-cobogo": "Twelve flats in Vila Madalena behind white cobogó screens and planted balconies. How a west front in São Paulo handles the low afternoon sun.",
  "praca-coberta": "A 60 metre concrete canopy with trees growing through it turned a hot parking lot in Campinas into a shaded square with a small library.",
  "casa-da-encosta": "A timber and concrete house on a rainy hillside in Ubatuba, lifted off the ground so that water, roots and small animals pass below it.",
  "escola-das-mangueiras": "A public school in Recife where a shaded ramp replaces the corridor and every classroom opens on two sides to catch the breeze from the sea.",
  "vila-jabuticaba": "Nine row houses along one planted lane in Belo Horizonte, with slatted upper floors that close at noon and open wide after sunset.",
  "biblioteca-do-lago": "A public library in Brasília beside a shallow pool. How water, a deep beam and low vents make the dry season easier for readers.",
  "casa-patio": "A courtyard house in Goiânia with one tree, a dark pool and timber beams that draw moving stripes of shade. Climate, materials and planting.",
  "apartamento-higienopolis": "A 1962 flat in Higienópolis, São Paulo, loses its corridor and gains cross ventilation, new shutters and a kitchen window twice the size.",
};

const serviceTitle: Record<string, string> = {
  "private-houses": "Architects for private houses",
  housing: "Architects for shared housing",
  "public-spaces": "Public space design in Brazil",
  interiors: "Interior architecture, São Paulo",
  "modernist-renovation": "Modernist house renovation",
  gardens: "Garden and courtyard design",
  "climate-study": "Climate study for your plot",
  furniture: "Custom furniture and joinery",
};

const serviceText: Record<string, string> = {
  "private-houses": "Houses in the city, the countryside and on the coast, led by a partner. What you get, how the fee works, how long it takes and what to bring.",
  housing: "Small apartment buildings and row houses where every home has air from two sides. Stages, fees, times and two honest answers for developers.",
  "public-spaces": "Squares, schools and libraries that stay shaded at two in the afternoon. How we count, test and draw, and what a city should bring along.",
  interiors: "We move light and air before we talk about sofas: interiors for flats, offices and small shops in São Paulo, with stages, fees and times.",
  "modernist-renovation": "Care for Brazilian houses from the 1950s to the 1970s: survey, dry roofs, safe wiring and new shade that respects the original design.",
  gardens: "Planting that shades walls, drinks rain and looks after itself by the third year. Soil survey, native species and a care calendar included.",
  "climate-study": "Ten pages about sun, wind, rain and trees on a plot you own or want to buy, with one clear answer. See what the study covers and what not.",
  furniture: "Tables, benches and cabinets drawn for one house and built in small workshops, with a prototype first and certified Brazilian timber.",
};

/** One entry per real URL, detail pages included. The build pre-renders each one and lists it in the sitemap. */
const topics: PageMeta[] = [
  { path: "/", title: "Brazilian architects, São Paulo", description: "Architecture studio in Vila Madalena, São Paulo. Houses, housing and public spaces shaped by shade, moving air and gardens, from the city to Bahia." },
  {
    path: "/projects",
    title: "Houses and public spaces in Brazil",
    description: "Ten projects from São Paulo to Recife and how each one stays cool: deep roofs, cobogó screens, courtyards and cross ventilation. Filter by state.",
    jsonLd: [{ "@context": context, "@type": "ItemList", itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name })) }],
  },
  ...projects.map((p) => ({ path: projectPath(p), title: `${p.name}, ${p.kind.toLowerCase()}`, description: projectText[p.slug] })),
  { path: "/services", title: "Architecture services in Brazil", description: "Eight services from a short climate study to a complete house with garden and furniture. Compare what is included, the fee and the time each takes." },
  ...services.map((s) => ({
    path: servicePath(s),
    title: serviceTitle[s.slug],
    description: serviceText[s.slug],
    jsonLd: [{ "@context": context, "@type": "Service", name: s.name, serviceType: s.name, areaServed: "Brazil", description: s.line }],
  })),
  { path: "/studio", title: "Architecture studio, Vila Madalena", description: "Sixteen architects, landscape designers and model makers around one long table in Vila Madalena. How the studio began and three habits it keeps." },
  { path: "/team", title: "Our architects and model makers", description: "Meet Helena Prado, Rafael Souza and the people who draw, plant, build models and answer calls at the studio in Vila Madalena, São Paulo." },
  { path: "/method", title: "How we design for the climate", description: "Six phases from the first compass to the first summer in the house, with Portuguese phase names, times and what a roof edge does in each season." },
  { path: "/shade-guide", title: "Roof shade calculator and plants", description: "Work out how much noon shade a roof edge throws on a wall in eight Brazilian cities, see what each side needs, and choose from nine garden plants." },
  { path: "/journal", title: "Journal on shade, rain and permits", description: "Practical articles about building in a hot and rainy country: roof depth, cobogó, ipê trees, cross ventilation, tree permits, RRT and standards." },
  ...articles.map((a) => ({
    path: articlePath(a),
    title: a.title,
    description: articleText(a.slug),
    jsonLd: [{ "@context": context, "@type": "Article", headline: a.title, datePublished: a.iso, inLanguage: "en", author: { "@type": "Organization", name: "Estúdio Ipê" }, description: a.lead }],
  })),
  { path: "/start", title: "Start a project in four steps", description: "Tell us about the plot, the trees, your wishes and a budget band. Four short steps, then you see a summary and a first thought about its shade." },
  { path: "/visit", title: "Visit the studio in São Paulo", description: "Choose a day and a time to see the long table, the model shop and the terrace in Vila Madalena. Open on Tuesdays, Wednesdays and Thursdays." },
  {
    path: "/faq",
    title: "Working with architects in Brazil",
    description: "What an architect costs, how long a house takes, what an RRT is, when you need a permit and how a house stays cool: straight answers from São Paulo.",
    jsonLd: [{ "@context": context, "@type": "FAQPage", mainEntity: faqGroups.flatMap((g) => g.items).map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) }],
  },
  { path: "/contact", title: "Contact the São Paulo studio", description: "Write to the studio about a plot, a hot room or a square without trees, find the address in Vila Madalena, and see where to follow our work." },
  { path: "/privacy", title: "Privacy, nothing is collected", description: "This concept website does not track visitors, and its forms send and store nothing. Read what happens to what you type and what a host may log." },
  { path: "/cookies", title: "Cookies, none are set here", description: "This website sets no cookies and uses no local storage. A short page that says so, shows how to check it, and what would happen if that changed." },
];

function articleText(slug: string) {
  return {
    "how-deep-is-a-deep-roof": "How far should a roof reach past the wall? Work it out with the height of the noon sun in São Paulo in December, March and June, step by step.",
    "when-the-ipe-flowers": "Why the yellow ipê blooms on bare branches in the dry season, which kinds fit a garden, and how an architect uses the tree for summer shade.",
    "the-block-from-recife": "The cobogó was patented in Recife in 1929 and named after three men. How the hollow block works, where we use it and what it cannot do.",
    "a-window-needs-a-partner": "Cross ventilation in plain words: where the second window goes, why the way out should be larger, and a tissue paper test you can do tonight.",
    "letters-on-the-drawings": "What CAU, RRT and ART mean when you hire an architect in Brazil, what the fee table is for, and four questions to ask before you sign anything.",
    "before-you-cut-that-tree": "Cutting a tree on your own plot in São Paulo needs permission. What the city asks for, what the Atlantic Forest law adds, and a cheaper way out.",
    "a-house-in-the-rain": "Summer storms are short, heavy and warm. Follow one raindrop from roof to street and learn five things about gutters, terraces and tanks.",
    "what-the-standards-say-about-heat": "NBR 15220 and NBR 15575 in plain words: climate zones, minimum performance for homes, and three questions about heat to ask your designer.",
  }[slug]!;
}

/** The browser tab always starts with the site name. */
const named = (page: PageMeta): PageMeta => ({ ...page, title: `${site.name} | ${page.title}` });

export const pages = topics.map(named);

export const notFound = named({
  path: "/404",
  title: "Page not found",
  description: "This page does not exist or has moved.",
  noindex: true,
});

export const metaFor = (pathname: string) => pages.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
