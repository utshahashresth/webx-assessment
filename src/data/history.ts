export const chapters = [
  { title: "Ancient Origins", text: "The Kirant are one of Nepal’s oldest indigenous communities, believed to have lived in the eastern Himalayan region for thousands of years. Ancient texts like the Mahabharata mention them as skilled warriors, hunters, and mountain people connected closely to nature." },
  { title: "Kirant Dynasty in Nepal", text: "The Kirants established one of the earliest dynasties in Nepal and ruled the Kathmandu Valley from around 800 BCE to 300 CE. Their first king was King Yalambar, and traditional history says 29 Kirant kings ruled for over a thousand years." },
  { title: "Religion and Mundhum Tradition", text: "Kirants follow the Mundhum, an oral spiritual tradition based on nature worship, ancestors, and harmony with the environment. Rituals are guided by traditional priests such as Nakchhong, Mangpa, and Phedangma." },
  { title: "Culture and Lifestyle", text: "Kirant culture values community, respect for ancestors, and rituals connected to land, forests, and seasons. Their traditions, dances, music, and festivals reflect a deep relationship with nature and indigenous identity." },
  { title: "Major Kirant Groups", text: "The main Kirant groups are the Rai, Limbu, Yakkha, and Sunuwar communities. Each has its own language, customs, and festivals, but they share common Kirant roots and the philosophy of Mundhum." },
];

type Axes = { x?: number; y?: number; z?: number };

/** Where the statue is before any scrolling. Rotations are in degrees. */
export const statueStart = {
  position: [0, 0, 0],
  rotation: [0, 220, 0],
  scale: [1, 1, 1],
  light: [-0.2, 0.7, -1.7],
} as const;

/** What each section scrolls the statue towards. `light` is the point the orange spotlight aims at. */
export const statueKeyframes: { trigger: string; position?: Axes; rotation?: Axes; scale?: number; light?: Axes }[] = [
  { trigger: "#hero-section", position: { z: 1.8 }, light: { z: 0.1 } },
  { trigger: "#chapter-1", rotation: { x: -15 }, light: { x: -1.65, y: -0.85, z: 0.45 } },
  { trigger: "#chapter-2", rotation: { y: 280 }, scale: 0.7, light: { x: -5, y: -1.2, z: 5 } },
  { trigger: "#chapter-3", position: { x: 1 }, rotation: { y: 340 }, light: { x: -0.6, y: 1.05, z: 5 } },
  { trigger: "#chapter-4", position: { x: -0.2, z: 3 }, rotation: { y: 420 }, scale: 0.4, light: { x: 0, y: -1.2, z: 5 } },
  { trigger: "#chapter-5", position: { x: 0, z: 0 }, rotation: { y: 480 }, light: { x: 4, y: -4.25, z: -1.65 } },
  { trigger: "#last-section", position: { x: -0.2, y: 0.3, z: 2 }, rotation: { x: 15 } },
];
