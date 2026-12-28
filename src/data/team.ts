import type { PhotoName } from "./photos";

export type Person = { name: string; role: string; photo: PhotoName; line: string; shade: string };

export const partners: readonly Person[] = [
  { name: "Helena Prado", role: "Founding partner, architect", photo: "team-helena", line: "Leads the houses and argues for the smallest plan that works. Draws with a soft pencil and cuts the first model herself.", shade: "The bus stop on Rua Harmonia, under the tipuana" },
  { name: "Rafael Souza", role: "Founding partner, architect", photo: "team-rafael", line: "Leads schools and squares. Spends the first day of a project on a folding chair, counting people.", shade: "Any market hall at noon" },
];

export const leads: readonly Person[] = [
  { name: "Lívia Monteiro", role: "Landscape lead", photo: "team-livia", line: "Knows the name of every plant on site and which ones the neighbours will steal.", shade: "A jabuticabeira in her aunt's yard" },
  { name: "Otávio Brandão", role: "Technical director", photo: "team-otavio", line: "Checks every drawing that leaves the studio. Fond of gutters.", shade: "The underside of a good beam" },
  { name: "Aline Batista", role: "Architect, public spaces", photo: "team-aline", line: "Runs the talks with neighbours and turns them into plans.", shade: "The ramp of the school in Recife" },
  { name: "Caio Ferraz", role: "Project architect, houses", photo: "team-caio", line: "Your contact from permit to handover. Answers builders before breakfast.", shade: "A site tent with a coffee flask" },
  { name: "Sônia Tanaka", role: "Head of the model shop", photo: "team-sonia", line: "Forty years of card, wood and glue. Finds the mistake before the crane does.", shade: "Her workshop, lights off, door open" },
  { name: "Bruno Haddad", role: "Interiors and furniture", photo: "team-bruno", line: "Draws joinery at full size and repairs his own chairs.", shade: "A cane chair on a north veranda" },
];

export const others: readonly { name: string; role: string }[] = [
  { name: "Marina Lopes", role: "Architect" },
  { name: "Tiago Nunes", role: "Architect" },
  { name: "Beatriz Campos", role: "Architect" },
  { name: "Renata Aguiar", role: "Architect" },
  { name: "João Pedro Viana", role: "Landscape designer" },
  { name: "Camila Rezende", role: "Landscape designer" },
  { name: "Igor Matos", role: "Model maker" },
  { name: "Luísa Teixeira", role: "Studio manager" },
];
