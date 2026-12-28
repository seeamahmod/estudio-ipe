import { services } from "./services";

const options = (labels: readonly string[]) => labels.map((label) => ({ value: label, label }));

export const places = options(["In the city", "In the countryside", "On the coast", "In the hills", "An existing building"]);
export const states = options(["Bahia", "Distrito Federal", "Goiás", "Minas Gerais", "Paraná", "Pernambuco", "Rio de Janeiro", "Santa Catarina", "São Paulo", "Another state"]);
export const trees = options(["None", "One or two", "Many", "I am not sure"]);
export const heat = options(["Morning", "Noon", "Late afternoon", "All day", "I do not know"]);
export const kinds = services.map((s) => ({ value: s.slug, label: s.name }));
export const budgets = options(["Up to R$ 500,000", "R$ 500,000 to 1.5 million", "R$ 1.5 to 3 million", "More than R$ 3 million", "I would like advice first"]);
export const starts = options(["As soon as possible", "Within a year", "Later", "Only collecting ideas"]);

export const emptyAnswers = { place: "", state: "", town: "", size: "", trees: "", heat: "", kind: "", wish: "", budget: "", start: "", name: "", email: "" };
export type Answers = typeof emptyAnswers;

export const steps = [
  { title: "The plot", text: "Where is it, and how large?", fields: ["place", "state", "town", "size"] },
  { title: "The place", text: "What is already there?", fields: ["trees", "heat"] },
  { title: "Your wishes", text: "What should happen, and what must not?", fields: ["kind", "wish"] },
  { title: "Budget and you", text: "A band is enough. We talk about numbers later.", fields: ["budget", "start", "name", "email"] },
] as const satisfies readonly { title: string; text: string; fields: readonly (keyof Answers)[] }[];

export const labels: Record<keyof Answers, string> = {
  place: "Kind of plot",
  state: "State",
  town: "Town or neighbourhood",
  size: "Size in m²",
  trees: "Grown trees",
  heat: "Hottest time of day",
  kind: "Service",
  wish: "Wishes",
  budget: "Building budget",
  start: "Start",
  name: "Name",
  email: "Email",
};

/** First thought on the site, from the answers about trees and heat. */
export function firstThought({ heat: hot, trees: grown }: Answers) {
  const sun = {
    Morning: "Morning heat comes from the east. Light trees or shutters on that side are a good start.",
    Noon: "Heat at noon is the easy kind. A deep roof edge deals with it.",
    "Late afternoon": "Late sun comes from the west, under every roof. Think of screens or a dense tree on that side.",
    "All day": "Sun all day calls for one large roof first and for walls second.",
  }[hot];
  const tree = grown === "Many" || grown === "One or two" ? "Keep the trees you have. They are the oldest shade on the plot, and removing one may need a permit." : "Plant the first tree before the building starts. It gains a year.";
  return `${sun ?? "Note for one week when the terrace becomes too hot. That hour tells us which side needs shade."} ${tree}`;
}
