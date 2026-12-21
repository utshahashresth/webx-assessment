const KEY = "audioPreference";
const EVENT = "audioPreferenceChanged";

// In-memory only: autoplay is blocked until the visitor has clicked through the intro.
let enteredIntro = false;

export const hasEnteredIntro = () => enteredIntro;
export const markIntroEntered = () => {
  enteredIntro = true;
};

export const isAudioOn = () => localStorage.getItem(KEY) === "on";

export function setAudioOn(on: boolean) {
  localStorage.setItem(KEY, on ? "on" : "off");
  window.dispatchEvent(new Event(EVENT));
}

export function onAudioChange(listener: () => void) {
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
