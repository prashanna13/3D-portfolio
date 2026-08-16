import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../utils/motion.js";

gsap.registerPlugin(ScrollTrigger);

export function useLoader() {
  useEffect(() => {
    const svg = document.getElementById("ap-blades");
    if (svg) {
      const blades = 8;
      for (let i = 0; i < blades; i++) {
        const angle = (360 / blades) * i;
        const blade = document.createElementNS("http://www.w3.org/2000/svg", "path");
        blade.setAttribute("d", "M50,50 L50,8 A42,42 0 0,1 78,20 Z");
        blade.setAttribute("fill", "#151517");
        blade.setAttribute("stroke", "#3a3a3d");
        blade.setAttribute("stroke-width", "0.5");
        blade.setAttribute("transform", `rotate(${angle} 50 50)`);
        svg.appendChild(blade);
      }
    }

    const finish = () => {
      const loader = document.getElementById("loader");
      if (loader) loader.classList.add("hidden");
      document.body.classList.add("ready");
      ScrollTrigger.refresh();
    };

    const t = setTimeout(finish, prefersReducedMotion() ? 300 : 1500);
    return () => clearTimeout(t);
  }, []);
}
