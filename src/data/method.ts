export type Phase = { title: string; local: string; time: string; text: string; you: string; get: readonly string[] };

export const phases: readonly Phase[] = [
  { title: "Read the site", local: "Levantamento", time: "2 to 4 weeks", text: "We measure the plot, map the trees and stand in the sun with a compass. We also read the zoning rules and the deeds, because paper has a climate too.", you: "Walk the plot with us and tell us how you live.", get: ["Survey and tree map", "Sun and wind notes", "A first budget range"] },
  { title: "Draw the shade", local: "Estudo preliminar", time: "6 to 8 weeks", text: "Three small models with three different roofs. We put them under a lamp and turn the clock from December to June. You choose with your hands.", you: "Take the models home and move the furniture.", get: ["Three models", "One plan you believe in", "A garden sketch"] },
  { title: "Make it precise", local: "Anteprojeto", time: "8 to 10 weeks", text: "Rooms, structure, pipes and planting meet on the same sheet. Engineers join. The budget gets its second and more honest version.", you: "Say yes or no to materials, with samples in your hand.", get: ["Plans, sections and views", "Material list", "Checked budget"] },
  { title: "Get it approved", local: "Projeto legal", time: "Depends on the city", text: "We prepare the papers for the city and, where trees or protected areas are involved, for the environmental office. The architect in charge signs an RRT, the engineers sign their ART.", you: "Sign the forms and stay patient.", get: ["Approval set", "RRT for the design", "Answers to every request from the city"] },
  { title: "Draw it for the builder", local: "Projeto executivo", time: "10 to 14 weeks", text: "Everything a builder needs, at a scale that can be read on a dusty table. Joinery and planting included. Then we compare three offers with you.", you: "Meet the builders. Trust your stomach.", get: ["Full construction drawings", "Joinery and planting plans", "Comparison of offers"] },
  { title: "Be there", local: "Acompanhamento de obra", time: "12 to 18 months", text: "A visit every week in the city, every two or three weeks further away, always with a written note. After you move in we return twice: after the first summer and after the first dry season.", you: "Plant the first tree.", get: ["Site notes", "Handover folder", "Two return visits"] },
];

export const seasons = [
  { name: "Summer", months: "December to March", sun: "High at noon", rain: "Heavy, often late in the day", house: "Roof edges shade the glass. Windows stay open under them while it pours." },
  { name: "Autumn", months: "March to June", sun: "Lower every week", rain: "Fading", house: "The sun reaches the edge of the floor. Shutters open earlier." },
  { name: "Winter", months: "June to September", sun: "Low in the north", rain: "Little", house: "Sun comes under the roof and warms the floor. Yellow ipês flower without leaves." },
  { name: "Spring", months: "September to December", sun: "Climbing", rain: "Coming back", house: "Time to plant. New leaves close the gaps in the shade." },
];
