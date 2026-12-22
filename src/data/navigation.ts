export const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Rooms & Suites", href: "/room" },
  { name: "Wellness & Spa", href: "/wellness" },
  { name: "Dining", href: "/dining" },
  { name: "History", href: "/history" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

/** Rooms of the menu floor plan, in SVG units. `label` is the text centre. */
export const floorPlan = [
  { id: "home", name: "Home", href: "/", x: 699, y: 234.5, w: 299, h: 214, label: [848.5, 341.5] },
  { id: "wellness", name: "Wellness & Spa", lines: ["Wellness", "& Spa"], href: "/wellness", x: 168, y: 3.5, w: 527.5, h: 209, label: [431.8, 108] },
  { id: "dining", name: "Dining", href: "/dining", x: 699.5, y: 3.5, w: 298.5, h: 209, label: [848.7, 108] },
  { id: "room", name: "Rooms & Suites", lines: ["Rooms", "& Suites"], href: "/room", x: 168, y: 234.5, w: 359, h: 214, label: [347.5, 341.5] },
  { id: "gallery", name: "Gallery", href: "/gallery", x: 1001, y: 37.5, w: 137, h: 411, label: [1069.5, 243] },
  { id: "contact", name: "Contact", href: "/contact", x: 530, y: 215.5, w: 166, h: 135, label: [613, 283] },
  { id: "history", name: "History", href: "/history", x: 3, y: 37.5, w: 163, h: 411, label: [84.5, 243] },
  { id: "about", name: "About", href: "/about", x: 530, y: 353, w: 166, h: 185, label: [613, 445] },
];

export const floorPlanWalls =
  "M530 538.5H696V353.502L695.502 353.5L530.502 353L530 352.998V538.5ZM695 354.498V537.5H531V354.001L695 354.498ZM1001 37.999L1000.5 447.999L1000.5 448.5H1001L1137.5 448.514H1138V37.5H1001L1001 37.999ZM3 448.5H166V37.5H3V448.5ZM168 448.5H527V234.5H168V448.5ZM699 448.5H998V234.5H699V448.5ZM1137 38.5V447.513L1001.5 447.5L1002 38.5H1137ZM997 235.5V447.5H700V235.5H997ZM526 235.5V447.5H169V235.5H526ZM165 38.5V447.5H4V38.5H165ZM530 350.5H696V215.5H530V350.5ZM695 216.5V349.5H531V216.5H695ZM168 231.5H527V215.5H168V231.5ZM699 231.5H998V215.5H699V231.5ZM997 216.5V230.5H700V216.5H997ZM526 216.5V230.5H169V216.5H526ZM168 212.505L168.5 212.504L695.294 212H695.793V211.5L695.737 4V3.5H168V212.505ZM997.005 3C995.886 2.98899 780.205 3.35685 699.499 3.50684L699 3.50781V212.5H998.011L998.009 211.999L997.5 3.49902L997.499 3.00488L997.005 3ZM694.737 4.5L694.792 211L169 211.503V4.5H694.737ZM997.008 211.5H700V4.50586C779.036 4.35911 985.043 4.00771 996.501 4L997.008 211.5ZM527 451.505L526.5 451.504L0.5 451V34.998L165.57 34.4883L166.07 34.4863L166.069 33.9873L166.001 0.5H1001V34.4844L1001.5 34.4863L1140.5 34.998L1141 451.5H699V541.5H527V451.505Z";
