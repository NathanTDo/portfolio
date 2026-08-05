import { useEffect, useState } from "react";
import { API_BASE_URL } from "../config";
import Section from "./Section";
import ProjectCard from "./ProjectCard";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | error

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/projects`);
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        const data = await response.json();
        setProjects(data.projects);
        setStatus("success");
      } catch (err) {
        console.error("Failed to load projects:", err);
        setStatus("error");
      }
    };

    fetchProjects();
  }, []);

  return (
    <Section id="projects" title="Projects">
      {status === "loading" && (
        <p className="text-muted">Loading projects...</p>
      )}

      {status === "error" && (
        <p className="text-muted">
          Couldn't load projects. Make sure the backend is running at{" "}
          <code className="text-accent">{API_BASE_URL}</code>.
        </p>
      )}

      {status === "success" && projects.length === 0 && (
        <p className="text-muted">No projects yet. Check back soon.</p>
      )}

      {status === "success" && projects.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </Section>
  );
};

export default Projects;
