import type { PhotoName } from "./photos";

export const layers = ["Roof of leaves", "Wall and climber", "Ground and shade"] as const;
export type Light = "Full sun" | "Half shade" | "Shade";

export type Plant = {
  name: string;
  latin: string;
  photo: PhotoName;
  alt: string;
  layer: (typeof layers)[number];
  light: Light;
  gives: string;
  care: string;
};

export const plants: readonly Plant[] = [
  { name: "Ipê-amarelo", latin: "Handroanthus chrysotrichus", photo: "plant-ipe", alt: "Clusters of yellow ipê flowers on bare branches", layer: "Roof of leaves", light: "Full sun", gives: "Thin shade in summer and almost none in the dry months, when it drops its leaves and flowers. Good on the side where you want winter sun.", care: "Plant it young, at the start of the rains. Give the roots room, and do not park on them." },
  { name: "Jerivá", latin: "Syagrus romanzoffiana", photo: "plant-jeriva", alt: "Arching palm leaf with drops of rain", layer: "Roof of leaves", light: "Full sun", gives: "A light, moving shade high above the ground. Lets breeze pass at head height.", care: "Keep the old leaves until they are brown. The fruit feeds birds and stains pale paving." },
  { name: "Primavera", latin: "Bougainvillea spectabilis", photo: "plant-bougainvillea", alt: "Bougainvillea with pink bracts hanging over a pale wall", layer: "Wall and climber", light: "Full sun", gives: "A coat for a hot wall or a gate. Known around the world as bougainvillea, at home in Brazil.", care: "Little water once it has settled. It has thorns, so keep it off the handrail." },
  { name: "Maracujá", latin: "Passiflora edulis", photo: "plant-passionfruit", alt: "Cut passion fruits with orange pulp", layer: "Wall and climber", light: "Full sun", gives: "Quick green shade on wires in front of a kitchen wall. And fruit.", care: "Needs something to climb and a new plant every few years." },
  { name: "Filodendro-cordato", latin: "Philodendron hederaceum", photo: "plant-philodendron", alt: "Climbing plant with heart-shaped leaves", layer: "Wall and climber", light: "Shade", gives: "Covers balcony rails and shaded walls where nothing flowers.", care: "Cut it when it reaches the neighbour. Keep it away from pets that chew leaves." },
  { name: "Caeté", latin: "Heliconia psittacorum", photo: "plant-heliconia", alt: "Orange heliconia flowers with broad leaves", layer: "Ground and shade", light: "Half shade", gives: "A soft wall at knee to hip height, bright orange, loved by hummingbirds.", care: "It walks. Set a root barrier or enjoy the surprise." },
  { name: "Samambaia", latin: "Nephrolepis", photo: "plant-fern", alt: "Fresh green fern leaves", layer: "Ground and shade", light: "Shade", gives: "Cool, damp green under a roof edge, the place where most plants give up.", care: "Never let it dry out. Rain from the gutter is enough in the wet months." },
  { name: "Maranta", latin: "Goeppertia", photo: "plant-calathea", alt: "Broad leaf with pale and dark green stripes", layer: "Ground and shade", light: "Shade", gives: "Patterned leaves for courtyards. They fold up at night, which children like to check.", care: "Out of the wind and out of direct sun." },
  { name: "Bromélia", latin: "Bromeliaceae", photo: "plant-bromeliad", alt: "Dark rosette of long leaves with an arching flower stem", layer: "Ground and shade", light: "Half shade", gives: "Grows with almost no soil, on a wall, a branch or a roof edge.", care: "Rinse the cup of leaves often, so mosquitoes cannot breed in it." },
];
