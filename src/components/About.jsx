
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  FaUserGraduate,
  FaLaptopCode,
  FaCloud,
  FaPaintBrush,
  FaProjectDiagram,
  FaCertificate,
  FaBriefcase,
  FaCode,
  FaTimes,
  FaArrowRight,
} from "react-icons/fa";

function About() {
  const reduceMotion = useReducedMotion();
  const [selectedJourney, setSelectedJourney] = useState(null);

  const stats = [
    { icon: <FaProjectDiagram />, value: "4+", title: "Projects" },
    { icon: <FaCertificate />, value: "8+", title: "Certifications" },
    { icon: <FaBriefcase />, value: "4", title: "Internships" },
    { icon: <FaCode />, value: "10+", title: "Technologies" },
  ];

  const cards = [
    {
      icon: <FaUserGraduate />,
      number: "01",
      title: "Education",
      text: "B.Tech Information Technology\nSRM Madurai College for Engineering and Technology",
      color: "pink",
      detail:
        "My academic journey in Information Technology is helping me build a strong foundation in programming, computing concepts, and problem-solving.",
      highlights: [
        "B.Tech Information Technology",
        "SRM Madurai College for Engineering and Technology",
      ],
    },
    {
      icon: <FaLaptopCode />,
      number: "02",
      title: "Software Development",
      text: "Passionate about Python, JavaScript, React and building modern applications.",
      color: "lavender",
      detail:
        "I enjoy transforming ideas into practical applications and exploring different technologies to create useful digital solutions.",
      highlights: [
        "Python and JavaScript",
        "React development",
        "Building modern applications",
      ],
    },
    {
      icon: <FaCloud />,
      number: "03",
      title: "Cloud Computing",
      text: "Hands-on experience in Cloud Computing with internship exposure and AWS learning.",
      color: "peach",
      detail:
        "My interest in cloud computing has grown through internship exposure and learning about cloud platforms and their practical applications.",
      highlights: [
        "Cloud Computing internship exposure",
        "AWS learning",
        "Exploring cloud technologies",
      ],
    },
    {
      icon: <FaPaintBrush />,
      number: "04",
      title: "UI/UX Design",
      text: "Creating clean, user-friendly interfaces using Figma and modern design principles.",
      color: "rose",
      detail:
        "I enjoy designing interfaces that balance visual appeal with usability, focusing on clear layouts and user-friendly experiences.",
      highlights: [
        "Figma",
        "User-friendly interfaces",
        "Modern design principles",
      ],
    },
  ];

  const reveal = {
    hidden: reduceMotion ? false : { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="about" className="about-section">
      <div className="about-container">

        <motion.div
          className="about-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView="visible"
          variants={reveal}
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="about-eyebrow">GET TO KNOW ME</span>

          <h2>
            A Little About <span>Me.</span>
          </h2>

          <div className="about-heading-line" />

          <p>
            I'm <strong>Rathika Saravanan</strong>, an Information Technology
            student passionate about Software Development, Cloud Computing,
            Artificial Intelligence, UI/UX Design, and building impactful
            digital experiences. I enjoy solving real-world problems,
            continuously learning emerging technologies, and creating modern,
            user-friendly applications.
          </p>
        </motion.div>

        <div className="about-stats">
          {stats.map((item, index) => (
            <motion.div
              key={item.title}
              className="about-stat-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={reduceMotion ? undefined : { y: -8 }}
            >
              <div className="about-stat-icon">{item.icon}</div>
              <h3>{item.value}</h3>
              <p>{item.title}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="about-subheading"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView="visible"
          variants={reveal}
          viewport={{ once: true }}
        >
          <span>WHAT I DO</span>
          <h3>My Interests & Expertise</h3>
        </motion.div>

        <div className="about-cards">
          {cards.map((card, index) => (
            <motion.article
              key={card.title}
              className={`about-info-card ${card.color} journey-card`}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={reduceMotion ? undefined : { y: -10 }}
              onClick={() => setSelectedJourney(card)}
              tabIndex={0}
              role="button"
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelectedJourney(card);
                }
              }}
              aria-label={`Explore ${card.title} journey`}
            >
              <div className="about-card-top">
                <div className="about-card-icon">{card.icon}</div>
                <span className="about-card-number">{card.number}</span>
              </div>

              <h4>{card.title}</h4>
              <p>{card.text}</p>

             <div className="about-card-bottom">
  <span className="journey-explore-button">
    Explore My Journey
    <span className="journey-button-arrow">↗</span>
  </span>
</div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedJourney && (
          <motion.div
            className="journey-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedJourney(null)}
          >
            <motion.div
              className={`journey-modal journey-modal-${selectedJourney.color}`}
              initial={reduceMotion ? false : { opacity: 0, y: 30, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="journey-modal-title"
            >
              <button
                className="journey-modal-close"
                onClick={() => setSelectedJourney(null)}
                aria-label="Close journey details"
              >
                <FaTimes />
              </button>

              <div className="journey-modal-icon">
                {selectedJourney.icon}
              </div>

              <span className="journey-modal-number">
                MY JOURNEY / {selectedJourney.number}
              </span>

              <h3 id="journey-modal-title">
                {selectedJourney.title}
              </h3>

              <p className="journey-modal-description">
                {selectedJourney.detail}
              </p>

              <div className="journey-modal-highlights">
                {selectedJourney.highlights.map((item) => (
                  <div key={item}>
                    <FaArrowRight />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <button
                className="journey-modal-done"
                onClick={() => setSelectedJourney(null)}
              >
                Back to My Journey
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default About;
