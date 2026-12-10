
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaCloud,
  FaPalette,
  FaXmark,
} from "react-icons/fa6";

function Skills() {
  const reduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState(null);

  const categories = [
    {
      title: "Programming Languages",
      subtitle: "Building logic and solving problems",
      icon: <FaCode />,
      color: "programming",
      description:
        "Programming languages I explore to develop logical thinking and build applications.",
      items: ["Python", "Java"],
    },
    {
      title: "Web Development",
      subtitle: "Creating modern web experiences",
      icon: <FaLaptopCode />,
      color: "web",
      description:
        "Technologies used to create responsive, interactive and modern web experiences.",
      items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Bootstrap"],
    },
    {
      title: "Database & Backend",
      subtitle: "Working with data and application services",
      icon: <FaDatabase />,
      color: "database",
      description:
        "Database technologies and backend concepts for managing application data and services.",
      items: ["SQL", "MySQL", "Supabase", "Node.js", "REST APIs", "JSON"],
    },
    {
      title: "Cloud & Developer Tools",
      subtitle: "Development environments and cloud platforms",
      icon: <FaCloud />,
      color: "cloud",
      description:
        "Cloud platforms and development tools that support building and managing applications.",
      items: ["AWS Cloud", "Git", "GitHub", "VS Code", "Docker", "Postman"],
    },
    {
      title: "UI/UX & Design",
      subtitle: "Designing meaningful user experiences",
      icon: <FaPalette />,
      color: "design",
      description:
        "Design tools and concepts for creating intuitive, accessible and user-friendly interfaces.",
      items: ["Figma", "Canva", "Wireframing", "Prototyping", "Responsive Design"],
    },
  ];

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") setActiveCategory(null);
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">

        <motion.div
          className="skills-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="skills-eyebrow">MY TECHNICAL TOOLKIT</span>
          <h2>
            Skills & <span>Technologies.</span>
          </h2>
          <div className="skills-heading-line" />
          <p>
            Exploring technologies, developing new skills and building
            creative solutions through code, design and innovation.
          </p>
        </motion.div>

        <div className="skills-showcase-grid">
          {categories.map((category, index) => (
            <motion.article
              key={category.title}
              className={`skills-showcase-card ${category.color}`}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={reduceMotion ? undefined : { y: -7 }}
            >
              <div className="skills-showcase-header">
                <div className="skills-showcase-icon">
                  {category.icon}
                </div>
                <div>
                  <h3>{category.title}</h3>
                  <p>{category.subtitle}</p>
                </div>
              </div>

              <div className="skills-showcase-footer">
                <span>EXPLORE • CREATE • LEARN</span>
                <button
                  type="button"
                  className="skills-footer-arrow"
                  aria-label={`Explore ${category.title}`}
                  onClick={() => setActiveCategory(category)}
                >
                  ↗
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="skills-note"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span>✧</span>
          Always curious. Always learning. Always building.
          <span>✧</span>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeCategory && (
          <motion.div
            className="skills-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCategory(null)}
          >
            <motion.div
              className={`skills-modal-card ${activeCategory.color}`}
              role="dialog"
              aria-modal="true"
              aria-labelledby="skills-modal-title"
              initial={reduceMotion ? false : { opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="skills-modal-close"
                onClick={() => setActiveCategory(null)}
                aria-label="Close skills popup"
              >
                <FaXmark />
              </button>

              <div className="skills-modal-icon">
                {activeCategory.icon}
              </div>

              <span className="skills-modal-eyebrow">
                MY TECHNICAL TOOLKIT
              </span>

              <h2 id="skills-modal-title">
                {activeCategory.title}
              </h2>

              <p className="skills-modal-description">
                {activeCategory.description}
              </p>

              <div className="skills-modal-list">
                {activeCategory.items.map((item, index) => (
                  <motion.span
                    key={item}
                    className="skills-modal-chip"
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.06 }}
                  >
                    {item}
                  </motion.span>
                ))}
              </div>

              <div className="skills-modal-bottom">
                <span>ALWAYS LEARNING • ALWAYS GROWING</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Skills;
