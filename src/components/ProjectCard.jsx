import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt, FaEye } from "react-icons/fa";

function ProjectCard({ project, onPreview }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
      className="bg-slate-900 border border-slate-700 rounded-2xl p-6 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20 transition-all"
    >
      <h3 className="text-2xl font-bold text-white">
        {project.title}
      </h3>

      <p className="text-gray-400 mt-4 leading-7">
        {project.description}
      </p>

      {/* Technologies */}
      <div className="flex flex-wrap gap-2 mt-6">
        {project.technologies.map((tech, index) => (
          <span
            key={index}
            className="bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-sm"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Bottom */}
      <div className="flex justify-between items-center mt-8">

        <span
          className={`px-4 py-2 rounded-full text-sm font-semibold ${
            project.status === "Completed"
              ? "bg-green-500/20 text-green-400"
              : project.status === "In Progress"
              ? "bg-yellow-500/20 text-yellow-300"
              : "bg-blue-500/20 text-blue-300"
          }`}
        >
          {project.status}
        </span>

        <div className="flex gap-5 text-2xl">

          {/* Preview */}
          <button
            onClick={onPreview}
            className="hover:text-cyan-400 transition"
            title="Preview"
          >
            <FaEye />
          </button>

          {/* GitHub */}
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyan-400 transition"
            title="GitHub"
          >
            <FaGithub />
          </a>

          {/* Live Demo */}
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="hover:text-cyan-400 transition"
            title="Live Demo"
          >
            <FaExternalLinkAlt />
          </a>

        </div>

      </div>
    </motion.div>
  );
}

export default ProjectCard;