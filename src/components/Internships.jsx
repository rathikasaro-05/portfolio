
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { internships } from "../data/portfolio";
import { FaBriefcase, FaEye, FaArrowRight } from "react-icons/fa";
import PreviewModal from "./PreviewModal";

function Internships() {
  const [selectedImage, setSelectedImage] = useState(null);
  const reduceMotion = useReducedMotion();

  return (
    <section id="internships" className="internships-section">
      <div className="internships-container">

        {/* SECTION HEADING */}
        <motion.div
          className="internships-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="internships-eyebrow">LEARNING THROUGH EXPERIENCE</span>

          <h2>
            My Internship <span>Journey.</span>
          </h2>

          <div className="internships-heading-line" />

          <p>
            My professional learning experiences across multiple domains,
            where I explored new technologies, developed practical skills
            and gained valuable industry exposure.
          </p>
        </motion.div>

        {/* INTERNSHIP TIMELINE */}
        <div className="internship-timeline">
          {internships.map((item, index) => (
            <motion.article
              key={item.id}
              className="internship-timeline-item"
              initial={reduceMotion ? false : { opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="internship-timeline-marker">
                <FaBriefcase />
              </div>

              <div className="internship-card">
                <div className="internship-card-top">
                  <span className="internship-duration">
                    {item.duration}
                  </span>

                  <span className="internship-number">
                    EXPERIENCE {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3>{item.company}</h3>

                <h4>{item.role}</h4>

                <p className="internship-description">
                  {item.description}
                </p>

                <div className="internship-card-footer">
                  <span className="internship-learning-label">
                    <span className="internship-learning-dot" />
                    PROFESSIONAL LEARNING
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedImage(item)}
                    className="internship-preview-button"
                  >
                    <FaEye />
                    View Experience
                    <FaArrowRight className="internship-button-arrow" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* BOTTOM MESSAGE */}
        <motion.div
          className="internships-footer"
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span>✦</span>
          Every experience is a step towards growth.
          <span>✦</span>
        </motion.div>

      </div>

      {/* PREVIEW MODAL */}
      <PreviewModal
        isOpen={selectedImage !== null}
        onClose={() => setSelectedImage(null)}
        image={selectedImage?.preview}
        title={selectedImage?.company}
      />
    </section>
  );
}

export default Internships;