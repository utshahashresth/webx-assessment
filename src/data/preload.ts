/** Assets the intro counter waits for. */
export const criticalAssets = [
  "/models/warrior-transformed.glb",
  "/images/key-hole-1.webp",
  "/videos/wellness-video-1.mp4",
  "/videos/dining-3.mp4",
  "/images/home/hotel-front-view-6.webp",
  "/images/home/reception-1.webp",
  "/images/wellness/meditation-1.webp",
  "/images/home/reception-3.webp",
  "/images/home/statue-3.webp",
  "/images/room/double-bedroom-3.webp",
  "/images/room/twin-bedroom-1.webp",
  "/images/room/single-bedroom-1.webp",
  "/images/room/king-queen-bedroom-1.webp",
  "/images/room/double-bedroom-suite-3.webp",
  "/images/room/double-bedroom-suite-1.webp",
];

/** Critical assets for other pages: on phones they leave the intro and join the background queue. */
export const offHomeAssets = ["/models/warrior-transformed.glb", "/videos/wellness-video-1.mp4"];

/** Fetched quietly, two at a time, once the intro is out of the way. */
export const backgroundAssets = [
  "/audios/bgm.mp3",
  ...[0, 2, 3, 4, 5, 6].map((n) => `/videos/reels/reel-${n}.mp4`),
  "/videos/mountain-1.mp4",
  ...["dining-1", "dining-19", "dining-20", "dining-23", "dining-22", "dish-1", "dish-2", "dish-3", "dish-7", "dish-8", "dish-9"].map((n) => `/images/dining/${n}.webp`),
  ...["dining-1", "dining-2", "double-bedroom-2", "double-bedroom-suite-2", "luxury-1", "luxury-2", "event-hall-2", "wedding-hall-2"].map((n) => `/images/room/${n}.webp`),
  ...["reception-4", "rooftop-1", "rooftop-2", "renaissance-painting-1", "kirant-7", "kirant-8", "gorkhali-2"].map((n) => `/images/home/${n}.webp`),
];
