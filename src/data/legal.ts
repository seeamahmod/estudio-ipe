export type LegalPage = { path: string; title: string; lead: string; parts: readonly { h: string; p: readonly string[] }[] };

export const legalPages: readonly LegalPage[] = [
  {
    path: "/privacy",
    title: "Privacy",
    lead: "Short version: this website does not collect anything about you.",
    parts: [
      { h: "What this website is", p: ["Estúdio Ipê is a concept. It is not a real architecture practice, and the people, projects, prices and figures on these pages are invented. The website was designed and developed by Seeam."] },
      { h: "What you type into the forms", p: ["The forms for a new project, a studio visit and a message check your answers inside your own browser and then show a result on the page. Nothing is sent, and nothing is saved. When you leave or reload the page, what you typed is gone.", "Please do not enter real personal details. They would not reach anybody."] },
      { h: "Visitor numbers and other companies", p: ["There is no visitor tracking, no advertising and no content from other companies on these pages. Fonts and photos come from the same address as the website."] },
      { h: "The hosting company", p: ["Like every website, this one runs on a server. The hosting company may keep technical logs, such as the address of your connection and the time of the request, to run the service safely. We do not use them to learn about you."] },
      { h: "Your rights", p: ["In Brazil the Lei Geral de Proteção de Dados, law 13.709 of 2018, gives you the right to ask what is stored about you and to have it corrected or deleted. Here the answer is simple: there is nothing to look up."] },
    ],
  },
  {
    path: "/cookies",
    title: "Cookies",
    lead: "None. That is the whole policy, but here are the details.",
    parts: [
      { h: "No cookies are set", p: ["This website does not set cookies of its own and does not load anything from other companies that could set them. That is why no banner asked you to click a button."] },
      { h: "No other storage either", p: ["Some websites keep notes in your browser's local storage. This one does not. Your filters, answers and choices live only as long as the page is open."] },
      { h: "How to check", p: ["Open the developer tools of your browser, look for Storage or Application, and select this website. The lists for cookies, local storage and session storage should be empty."] },
      { h: "If this changes", p: ["If the website ever needs a cookie, this page will say which one, what it does and how long it stays, before it is used."] },
    ],
  },
];
