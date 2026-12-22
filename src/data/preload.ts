/** Assets the intro counter waits for: everything visible above and just below the fold. */
export const criticalAssets = [
  "/images/key-hole-1.webp",
  "/images/home/hotel-front-view-6.webp",
  "/images/home/reception-1.webp",
  "/images/home/reception-3.webp",
  "/images/wellness/meditation-1.webp",
  "/images/room/double-bedroom-3.webp",
  "/images/room/twin-bedroom-1.webp",
  "/images/room/single-bedroom-1.webp",
  "/images/room/king-queen-bedroom-1.webp",
  "/images/room/double-bedroom-suite-3.webp",
  "/images/room/double-bedroom-suite-1.webp",
];

/** Fetched quietly, two at a time, once the intro is out of the way. */
export const backgroundAssets = [
  "/audios/bgm.mp3",
  "/images/dining/dining-1.webp",
  ...[0, 2, 3, 4, 5, 6].map((n) => `/videos/reels/reel-${n}.mp4`),
  ...[1, 2, 3, 4, 5].map((n) => `/images/review/reviews-${n}.webp`),
  "/videos/golden.mp4",
];
