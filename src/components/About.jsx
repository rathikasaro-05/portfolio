import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaLaptopCode,
  FaCloud,
  FaPaintBrush,
  FaProjectDiagram,
  FaCertificate,
  FaBriefcase,
  FaCode,
} from "react-icons/fa";

function About() {
  const cards = [
    {
      icon: <FaUserGraduate />,
      title: "Education",
      text: "B.Tech Information Technology\nSRM Madurai College for Engineering and Technology",
    },
    {
      icon: <FaLaptopCode />,
      title: "Software Development",
      text: "Passionate about Python, JavaScript, React and building modern applications.",
    },
    {
      icon: <FaCloud />,
      title: "Cloud Computing",
      text: "Hands-on experience in Cloud Computing with internship exposure and AWS learning.",
    },
    {
      icon: <FaPaintBrush />,
      title: "UI/UX Design",
      text: "Creating clean, user-friendly interfaces using Figma and modern design principles.",
    },
  ];

  const stats = [
    {
      icon: <FaProjectDiagram />,
      value: "4+",
      title: "Projects",
    },
    {
      icon: <FaCertificate />,
      value: "8+",
      title: "Certifications",
    },
    {
      icon: <FaBriefcase />,
      value: "4",
      title: "Internships",
    },
    {
      icon: <FaCode />,
      value: "10+",
      title: "Technologies",
    },
  ];

  return (
    <section
      id="about"
      className="bg-slate-950 text-white py-24 px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-5xl font-bold">
            About <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
            I'm <span className="text-cyan-400 font-semibold">Rathika Saravanan</span>,
            an Information Technology student passionate about Software Development,
            Cloud Computing, Artificial Intelligence, UI/UX Design, and building
            impactful digital experiences. I enjoy solving real-world problems,
            continuously learning emerging technologies, and creating modern,
            user-friendly applications.
          </p>
        </motion.div>

        {/* Stats */}

        <div className="grid md:grid-cols-4 gap-6 mt-16">

          {stats.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                y: -8,
              }}
              className="bg-slate-900 rounded-2xl border border-slate-700 p-8 text-center hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(34,211,238,0.25)] transition-all"
            >

              <div className="text-4xl text-cyan-400 mb-5 flex justify-center">
                {item.icon}
              </div>

              <h3 className="text-4xl font-bold text-cyan-400">
                {item.value}
              </h3>

              <p className="text-gray-400 mt-2">
                {item.title}
              </p>

            </motion.div>

          ))}

        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {cards.map((card, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{
                y: -12,
                scale: 1.03,
              }}
              className="bg-slate-900 border border-slate-700 rounded-2xl p-8 hover:border-cyan-400 hover:shadow-[0_0_40px_rgba(34,211,238,0.25)] transition-all"
            >

              <div className="text-5xl text-cyan-400 mb-6">
                {card.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {card.title}
              </h3>

              <p className="text-gray-400 whitespace-pre-line leading-8">
                {card.text}
              </p>

            </motion.div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default About;