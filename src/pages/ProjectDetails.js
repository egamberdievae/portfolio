import React from "react";
import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";

const ProjectDetails = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="container" style={{ padding: "5rem 0" }}>
        <h2>Loyiha topilmadi</h2>
        <Link to="/" className="btn btn-primary">
          Bosh sahifaga qaytish
        </Link>
      </div>
    );
  }

  return (
    <div className="project-details" style={{ padding: "7rem 0 3rem" }}>
      <div className="container">
        <Link
          to="/"
          className="btn btn-outline"
          style={{ marginBottom: "2rem" }}
        >
          ← Ortga qaytish
        </Link>
        <div className="project-details-content">
          <div className="project-details-image">
            <img
              src={project.image}
              alt={project.title}
              style={{ width: "100%", borderRadius: "10px" }}
            />
          </div>
          <div className="project-details-info">
            <h1>{project.title}</h1>
            <p
              className="project-description"
              style={{
                fontSize: "1.1rem",
                lineHeight: "1.8",
                margin: "1.5rem 0",
              }}
            >
              {project.fullDescription}
            </p>
            <div className="project-tech">
              <h3>Ishlatilgan texnologiyalar:</h3>
              <div
                className="tech-tags"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.5rem",
                  margin: "1rem 0",
                }}
              >
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div
              className="project-links"
              style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}
            >
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Liveni ko'rish
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                GitHub kod
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
