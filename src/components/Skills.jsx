import { motion } from "framer-motion";
import { skills } from "../data/portfolio";
import {
  FaCode,
  FaLaptopCode,
  FaCloud,
  FaPalette,
} from "react-icons/fa";

function Skills() {
  const categories = [
    {
      title: "Programming Languages",
      icon: <FaCode />,
      items: skills.filter((skill) =>
        ["Python", "Java", "C", "C++"].includes(skill.name)
      ),
    },
    {
      title: "Web Development",
      icon: <FaLaptopCode />,
      items: skills.filter((skill) =>
        ["HTML", "CSS", "JavaScript", "React"].includes(skill.name)
      ),
    },
    {
      title: "Cloud & Dev Tools",
      icon: <FaCloud />,
      items: skills.filter((skill) =>
        ["AWS Cloud"].includes(skill.name)
      ),
    },
    {
      title: "Design Tools",
      icon: <FaPalette />,
      items: skills.filter((skill) =>
        ["UI/UX (Figma)", "Canva"].includes(skill.name)
      ),
    },
  ];

  return (
    <section
      id="skills"
      className="bg-slate-900 text-white py-24 px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold">
            Technical <span className="text-cyan-400">Skills</span>
          </h2>

          <p className="text-gray-400 mt-5 text-lg">
            Technologies and tools that I use to build modern applications.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

          {categories.map((category, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="bg-slate-950 rounded-2xl border border-slate-700 p-8 hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(34,211,238,0.25)] transition-all"
            >

              <div className="flex items-center gap-4 mb-8">

                <div className="text-3xl text-cyan-400">
                  {category.icon}
                </div>

                <h3 className="text-2xl font-bold">
                  {category.title}
                </h3>

              </div>

              {category.items.map((skill, i) => (

                <div key={i} className="mb-6">

                  <div className="flex justify-between mb-2">

                    <span className="font-medium">
                      {skill.name}
                    </span>

                    <span className="text-cyan-400 text-sm">
                      {skill.level}
                    </span>

                  </div>

                  <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">

                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{
                        width: `${skill.percentage}%`,
                      }}
                      transition={{
                        duration: 1.2,
                        delay: i * 0.15,
                      }}
                      viewport={{ once: true }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
                    />

                  </div>

                </div>

              ))}

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Skills;