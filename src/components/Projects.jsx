
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "../data/portfolio";
import ProjectCard from "./ProjectCard";
import PreviewModal from "./PreviewModal";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section id="projects" className="projects-section">
        <div className="projects-container">

          {/* SECTION HEADING */}
          <motion.div
            className="projects-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="projects-eyebrow">MY CREATIVE WORK</span>

            <h2>
              Things I've <span>Built.</span>
            </h2>

            <div className="projects-heading-line" />

            <p>
              A collection of projects that demonstrate my skills in React,
              Cloud Computing, Python, UI/UX Design, and Artificial Intelligence.
              Each project represents an opportunity to learn, experiment
              and create something meaningful.
            </p>
          </motion.div>

          {/* PROJECT COUNT */}
          <motion.div
            className="projects-intro"
            initial={reduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <span>SELECTED PROJECTS</span>
            <span className="projects-count">
              {String(projects.length).padStart(2, "0")} PROJECTS
            </span>
          </motion.div>

          {/* PROJECT GRID */}
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={reduceMotion ? false : { opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                viewport={{ once: true, amount: 0.1 }}
              >
                <ProjectCard
                  project={project}
                  onPreview={() => setSelectedProject(project)}
                />
              </motion.div>
            ))}
          </div>

          {/* BOTTOM MESSAGE */}
          <motion.div
            className="projects-footer"
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span>✦</span>
            Turning ideas into digital experiences.
            <span>✦</span>
          </motion.div>

        </div>
      </section>

      {/* PROJECT PREVIEW MODAL */}
      <PreviewModal
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
        image={selectedProject?.preview}
        title={selectedProject?.title}
      />
    </>
  );
}

export default Projects;