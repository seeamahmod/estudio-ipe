/** Sun height at solar noon and the shade a flat roof edge throws on the wall below it. */
export type Facade = "north" | "south";

export const cities = [
  { id: "sao-paulo", name: "São Paulo, SP", lat: -23.55 },
  { id: "ubatuba", name: "Ubatuba, SP", lat: -23.43 },
  { id: "campinas", name: "Campinas, SP", lat: -22.91 },
  { id: "belo-horizonte", name: "Belo Horizonte, MG", lat: -19.92 },
  { id: "goiania", name: "Goiânia, GO", lat: -16.69 },
  { id: "trancoso", name: "Trancoso, BA", lat: -16.59 },
  { id: "brasilia", name: "Brasília, DF", lat: -15.79 },
  { id: "recife", name: "Recife, PE", lat: -8.05 },
] as const;
export type CityId = (typeof cities)[number]["id"];

/** Declination of the sun in degrees on the turning points of the year. */
export const days = [
  { id: "december", name: "21 December", season: "summer", sun: -23.44 },
  { id: "march", name: "21 March", season: "autumn", sun: 0 },
  { id: "june", name: "21 June", season: "winter", sun: 23.44 },
] as const;
export type DayId = (typeof days)[number]["id"];

export function noonShade(lat: number, sun: number, facade: Facade, roof: number, wall: number) {
  const offset = sun - lat;
  const height = 90 - Math.abs(offset);
  // Positive offset: the sun stands in the north at noon.
  const faced = facade === "north" ? offset > 0 : offset < 0;
  if (!faced) return { height, faced, shade: wall };
  return { height, faced, shade: Math.min(wall, roof * Math.tan((height * Math.PI) / 180)) };
}
