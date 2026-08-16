import { useEffect, useState } from "react";

import CustomCursor from "./components/CustomCursor.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Intro from "./components/Intro.jsx";
import About from "./components/About.jsx";
import ComputerScene from "./components/ComputerScene.jsx";
import Work from "./components/Work.jsx";
import CameraScene from "./components/CameraScene.jsx";
import Photography from "./components/Photography.jsx";
import Philosophy from "./components/Philosophy.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ProjectModal from "./components/ProjectModal.jsx";
import PhotoLightbox from "./components/PhotoLightbox.jsx";

import { useLoader } from "./hooks/useLoader.js";
import { prefersReducedMotion } from "./utils/motion.js";

export default function App() {
  const [activeProject, setActiveProject] = useState(null);
  const [activeGallery, setActiveGallery] = useState(null);
  useLoader();

  useEffect(() => {
    document.body.style.overflow = (activeProject || activeGallery) ? "hidden" : "";
  }, [activeProject, activeGallery]);

  const openGallery = (item, startIndex) => setActiveGallery({ item, startIndex });

  const handleProjectOpen = (project) => {
    if (project && project.title === "Personal Portfolio Website") {
      const computer = document.getElementById("computer-scene");
      const work = document.getElementById("work");
      const smooth = prefersReducedMotion() ? "auto" : "smooth";

      if (computer) {
        computer.scrollIntoView({ behavior: smooth, block: "start" });
      }

      if (work) {
        setTimeout(() => {
          work.scrollIntoView({ behavior: smooth, block: "start" });
        }, prefersReducedMotion() ? 0 : 700);
      }

      return;
    }

    setActiveProject(project);
  };

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <About />
        <ComputerScene />
        <Work onOpenProject={handleProjectOpen} />
        <CameraScene />
        <Photography onOpenGallery={openGallery} />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <PhotoLightbox set={activeGallery} onClose={() => setActiveGallery(null)} />
    </>
  );
}
