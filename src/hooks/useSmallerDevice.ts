import { useSyncExternalStore } from "react";

const QUERY = "(max-width: 1024px)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/** True for phones and tablets, up to and including 1024px wide. */
export function useSmallerDevice() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
}
