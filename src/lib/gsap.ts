import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Observer is used through ScrollTrigger.observe(): importing "gsap/Observer" directly
// breaks type checking because its typings file is named in a different case.
gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
