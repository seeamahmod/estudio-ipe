import type { Question } from "../components/Accordion";

/** The five questions on the home page. */
export const homeQuestions: readonly Question[] = [
  { q: "How much does an architect cost in São Paulo?", a: "Our fees follow the CAU/BR reference table and usually land between 8% and 12% of construction cost, agreed as a fixed fee per phase." },
  { q: "Do you design projects outside São Paulo?", a: "Yes. We have built from Pernambuco to Goiás. A partner visits the plot at the start, and a local architect or engineer helps us on site between visits." },
  { q: "How long does it take to design and build a house?", a: "Plan for about two years. Design and approval take 8 to 12 months, building another 12 to 18. Rain and permits are the two things we cannot speed up." },
  { q: "Can you renovate a modernist house from the 1960s?", a: "Yes, and we love them. We start with a survey of the roof, the wiring and what is original, then agree with you on what stays, what is repaired and what may change." },
  { q: "Do you also design the garden and furniture?", a: "Yes. Garden, joinery and loose furniture are drawn in the same studio, so shade, planting and rooms are planned together from the first sketch." },
];

export const faqGroups: readonly { title: string; items: readonly Question[] }[] = [
  { title: "Fees and first steps", items: homeQuestions },
  {
    title: "Papers and permits",
    items: [
      { q: "What is an RRT?", a: "The Registro de Responsabilidade Técnica records which architect is responsible for a design or for works. Engineers have their own version, the ART. Ask for a copy of each one that concerns your house." },
      { q: "Is the CAU/BR fee table a fixed price?", a: "No. It is a reference that helps both sides judge an offer. Every studio sets its own fee, so ask what is included in each phase and compare that." },
      { q: "Do I need approval from the city?", a: "For a new house, as a rule yes. In São Paulo the city issues an alvará before work starts and a certificate at the end. Small repairs may not need one. Rules change, so we check your address before we promise a date." },
      { q: "Can I cut a tree on my own plot?", a: "Not without permission. In the city of São Paulo, removing or moving a tree for a building project needs an authorisation and compensation planting. Areas with Atlantic Forest vegetation have a federal law of their own." },
    ],
  },
  {
    title: "Heat, rain and daily life",
    items: [
      { q: "Will the house really stay cool without machines?", a: "It depends on the place. In a mild climate, shade, cross air and heavy materials do most of the work. In very hot and humid nights a ceiling fan still helps, and we plan for it instead of hiding it." },
      { q: "Does deep shade make rooms dark?", a: "Not if light comes from two sides. Pale floors and ceilings carry daylight far into a room, and you lose the glare, not the light." },
      { q: "What happens when it rains hard?", a: "Deep roofs let you keep windows open. We size gutters for the heavy summer storms, lead water to planted beds and store some of it for the dry months." },
      { q: "Is a green house more expensive?", a: "A roof edge, a tree and a second window cost less than ducts and machines. What does cost more is time spent on the drawings." },
    ],
  },
];
