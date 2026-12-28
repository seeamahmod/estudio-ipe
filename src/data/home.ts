/** Copy of the home page, as in the design. */
export const principles = [
  { title: "Shade comes first", text: "Deep concrete roofs and brise soleil keep rooms 4°C cooler than the street in summer.", act: "sun" },
  { title: "Air moves through", text: "Cobogó screens and cross ventilation let every room breathe, even on still days.", act: "wind" },
  { title: "Gardens inside", text: "Courtyards and native planting bring rain, birds and shade right into the plan.", act: "plant" },
] as const;

export const numbers = [
  { value: "38", label: "built projects in 9 states" },
  { value: "4°C", label: "cooler indoors, on average" },
  { value: "12", label: "national architecture awards" },
  { value: "70%", label: "of clients come by referral" },
];

export const reviews = {
  lead: { quote: "“Our house stays cool all summer without a single air conditioner. Friends visit just to sit on the veranda.”", name: "Mariana Costa", role: "Casa Ipê, Alto de Pinheiros" },
  small: [
    { quote: "“They fought for every tree on our plot and won. The plaza is full every evening.”", name: "Paulo Andrade", role: "Secretary of Urbanism, Campinas" },
    { quote: "“Clear fees, honest timelines and drawings our builder actually loved.”", name: "Juliana Reis", role: "Casa Trancoso, Bahia" },
  ],
};

export const studioFacts = [
  { label: "Team", value: "16 people in one studio" },
  { label: "Languages", value: "Portuguese, English, Spanish" },
  { label: "Registered", value: "CAU/BR, Brazil" },
];
