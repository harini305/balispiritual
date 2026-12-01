import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(CustomEase, ScrollTrigger, ScrollToPlugin);
CustomEase.create("bsj-out", "0.23,1,0.32,1");
CustomEase.create("bsj-in-out", "0.77,0,0.175,1");

export { gsap, ScrollTrigger };
export const easeOut = "bsj-out";
export const easeInOut = "bsj-in-out";
