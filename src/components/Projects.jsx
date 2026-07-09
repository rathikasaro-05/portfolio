import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "../data/portfolio";
import ProjectCard from "./ProjectCard";
import PreviewModal from "./PreviewModal";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <section
        id="projects"
        className="min-h-screen bg-slate-900 text-white py-24 px-8"
      >
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold">
              My <span className="text-cyan-400">Projects</span>
            </h2>

            <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
              A collection of projects that demonstrate my skills in React,
              Cloud Computing, Python, UI/UX Design, and Artificial Intelligence.
            </p>
          </motion.div>

          {/* Project Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onPreview={() => setSelectedProject(project)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Preview Modal */}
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