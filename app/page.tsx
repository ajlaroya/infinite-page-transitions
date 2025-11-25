import Project from "@/components/Project";
import { getNextProject, projects } from "@/data/projects";

export default function Home() {
  const firstProject = projects[0];
  const nextProject = getNextProject(firstProject.slug);
  return (
    <main>
      <Project project={firstProject} nextProject={nextProject} />
    </main>
  );
}
