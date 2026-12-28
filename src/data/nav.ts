export const mainNav = [
  { to: "/projects", label: "Projects" },
  { to: "/studio", label: "Studio" },
  { to: "/services", label: "Services" },
  { to: "/journal", label: "Journal" },
  { to: "/contact", label: "Contact" },
];

export const moreNav = [
  { to: "/method", label: "How we work" },
  { to: "/shade-guide", label: "Shade guide" },
  { to: "/team", label: "Team" },
  { to: "/visit", label: "Visit the studio" },
  { to: "/faq", label: "Questions" },
];

export const contact = {
  email: "ola@estudioipe.com.br",
  phone: "+55 11 3816 4420",
  address: "Rua Harmonia 512, Vila Madalena, São Paulo, SP 05435 000",
};

export const footerNav = [
  {
    title: "Studio",
    links: [
      { to: "/projects", label: "Projects" },
      { to: "/services", label: "Services" },
      { to: "/team", label: "Team" },
      { to: "/journal", label: "Journal" },
    ],
  },
  {
    title: "Contact",
    links: [
      { to: "/contact", label: contact.email },
      { to: "/contact#reach", label: contact.phone },
      { to: "/contact#follow", label: "WhatsApp" },
    ],
  },
  {
    title: "Follow",
    links: ["Instagram", "LinkedIn", "Pinterest"].map((label) => ({ to: "/contact#follow", label })),
  },
];
