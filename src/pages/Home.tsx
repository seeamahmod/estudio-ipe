import { useState } from "react";
import { Cta } from "../sections/Cta";
import { Faq } from "../sections/Faq";
import { Hero } from "../sections/Hero";
import { Numbers } from "../sections/Numbers";
import { Principles } from "../sections/Principles";
import { Projects } from "../sections/Projects";
import { Reviews } from "../sections/Reviews";
import { Services } from "../sections/Services";
import { Studio } from "../sections/Studio";

export function Home() {
  // The leaf shadow in the second section moves on with the hero project.
  const [project, setProject] = useState(0);
  return (
    <>
      <Hero active={project} onChange={setProject} />
      <Principles step={project} />
      <Projects />
      <Numbers />
      <Services />
      <Reviews />
      <Studio />
      <Faq />
      <Cta section="09" />
    </>
  );
}
