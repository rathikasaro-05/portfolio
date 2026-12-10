
import { motion, useReducedMotion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaEye,
} from "react-icons/fa";

function ProjectCard({ project, onPreview }) {
  const reduceMotion = useReducedMotion();

  const statusClass =
    project.status === "Completed"
      ? "project-status-completed"
      : project.status === "In Progress"
      ? "project-status-progress"
      : "project-status-other";

  return (
    <motion.article
      className="project-showcase-card"
      whileHover={reduceMotion ? undefined : { y: -8 }}
      transition={{ duration: 0.3 }}
    >
      {/* PROJECT IMAGE */}
      <div className="project-image-container">
        {project.preview ? (
          <img
            src={project.preview}
            alt={`${project.title} project preview`}
            className="project-preview-image"
            loading="lazy"
          />
        ) : (
          <div className="project-image-placeholder">
            <span>✦</span>
            <p>{project.title}</p>
            <small>PROJECT PREVIEW</small>
          </div>
        )}

        <div className="project-image-overlay">
          <button
            type="button"
            onClick={onPreview}
            className="project-preview-button"
            aria-label={`Preview ${project.title}`}
          >
            <FaEye />
            Preview Project
          </button>
        </div>

        <span className={`project-status ${statusClass}`}>
          <span className="project-status-dot" />
          {project.status}
        </span>
      </div>

      {/* PROJECT DETAILS */}
      <div className="project-card-content">
       <div className="project-title-row">
  <h3>{project.title}</h3>
</div>

        <p className="project-description">
          {project.description}
        </p>

        {/* TECHNOLOGY TAGS */}
        <div className="project-tech-list">
          {project.technologies.map((tech, index) => (
            <span className="project-tech-tag" key={`${tech}-${index}`}>
              {tech}
            </span>
          ))}
        </div>

        {/* ACTION LINKS */}
        <div className="project-card-actions">
          <button
            type="button"
            onClick={onPreview}
            className="project-action-preview"
          >
            <FaEye />
            Preview
          </button>

          <div className="project-external-links">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-action-icon"
                aria-label={`View ${project.title} on GitHub`}
                title="GitHub"
              >
                <FaGithub />
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="project-action-icon"
                aria-label={`Open ${project.title} live demo`}
                title="Live Demo"
              >
                <FaExternalLinkAlt />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCard;