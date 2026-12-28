import sizes from "./photo-sizes.json";

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default", query: "?url" });

export type PhotoName = keyof typeof sizes;

export function photo(name: PhotoName) {
  const [width, height] = sizes[name];
  const url = (suffix = "") => files[`../assets/img/${name}${suffix}.webp`];
  const steps = [640, 1280].filter((step) => url(`-${step}`)).map((step) => `${url(`-${step}`)} ${step}w`);
  return { src: url(), srcSet: [...steps, `${url()} ${width}w`].join(", "), width, height };
}

/** Photos whose main object sits away from the middle and would be cut by a narrow or low frame. */
export const focus: Partial<Record<PhotoName, string>> = {
  "team-helena": "50% 10%",
  "team-rafael": "50% 10%",
  "team-livia": "50% 10%",
  "team-otavio": "50% 6%",
  "team-caio": "50% 10%",
  "team-aline": "50% 8%",
  "team-sonia": "50% 5%",
  "team-bruno": "50% 8%",
  mariana: "50% 0%",
  partners: "50% 20%",
  patio: "50% 30%",
  vila: "50% 32%",
  "vila-upper": "50% 32%",
  praca: "67% 50%",
  "hero-praca": "67% 50%",
};
