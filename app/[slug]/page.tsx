"use client";

import Project from "@/components/Project";
import { getNextProject, getProjectBySlug } from "@/data/projects";
import { notFound, useParams } from "next/navigation";

const Page = () => {
  const params = useParams();
  const slug = params.slug as string;

  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(slug);

  return (
    <main className="">
      <Project project={project} nextProject={nextProject} />
    </main>
  );
};

export default Page;
