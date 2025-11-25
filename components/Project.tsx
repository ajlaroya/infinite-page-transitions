import type { Project } from "@/data/projects";
import Hero from "./Hero";
import Experiments from "./Experiments";
import NextProject from "./NextProject";

type ProjectProps = {
  project: Project;
  nextProject?: Project;
};

const Project = ({ project, nextProject }: ProjectProps) => {
  return (
    <>
      <Hero project={project} />
      <Experiments project={project} />
      {nextProject && <NextProject nextProject={nextProject} />}
    </>
  );
};

export default Project;
