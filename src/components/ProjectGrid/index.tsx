import { Activity } from "react";
import { Card, type CardProps } from "../Card";

interface ProjectGridProps {
    projects: Array<CardProps & {id: string}>
} 

export function ProjectGrid({projects}: ProjectGridProps) {
  const canIShowProjects = projects.length > 0;
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ">
      <Activity mode={canIShowProjects ? "visible" : "hidden"}>
        {projects.map((project) => (
          <Card key={project.id} {...project} />
        ))}
      </Activity>
      <Activity mode={!canIShowProjects ? "visible" : "hidden"}>
        <p>Ainda não tenho nenhum projeto cadastrado 😞</p>
      </Activity>
    </div>
  );
}
