
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { achievements } from "../data/portfolio";
import {
  FaTrophy,
  FaEye,
  FaArrowRight,
  FaStar,
} from "react-icons/fa";
import PreviewModal from "./PreviewModal";

function Achievements() {
  const [selectedImage, setSelectedImage] = useState(null);
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section id="achievements" className="achievements-section">
        <div className="achievements-container">

          {/* SECTION HEADING */}
          <motion.div
            className="achievements-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="achievements-eyebrow">
              MOMENTS WORTH CELEBRATING
            </span>

            <h2>
              Achievements & <span>Highlights.</span>
            </h2>

            <div className="achievements-heading-line" />

            <p>
              Events, competitions and accomplishments that have shaped
              my academic journey and inspired me to keep growing.
            </p>
          </motion.div>

          {/* ACHIEVEMENT COUNT */}
          <div className="achievements-topline">
            <span>MY PROUD MOMENTS</span>

            <span className="achievements-count">
              {String(achievements.length).padStart(2, "0")} ACHIEVEMENTS
            </span>
          </div>

          {/* ACHIEVEMENT GRID */}
          <div className="achievements-grid">
            {achievements.map((item, index) => (
              <motion.article
                key={item.id ?? `${item.title}-${index}`}
                className="achievement-card"
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={reduceMotion ? undefined : { y: -8 }}
              >
                {/* CARD DECORATION */}
                <div className="achievement-card-top">
                  <div className="achievement-trophy-icon">
                    <FaTrophy />
                  </div>

                  <span className="achievement-star">
                    <FaStar />
                  </span>
                </div>

                {/* DETAILS */}
                <span className="achievement-label">
                  ACHIEVEMENT {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{item.title}</h3>

                <p className="achievement-organization">
                  {item.organization}
                </p>

                <p className="achievement-description">
                  {item.description}
                </p>

                {/* YEAR */}
                <div className="achievement-card-footer">
                  <span className="achievement-year">
                    {item.year}
                  </span>

                  {item.preview ? (
                    <button
                      type="button"
                      onClick={() => setSelectedImage(item)}
                      className="achievement-preview-button"
                    >
                      <FaEye />
                      View Proof
                      <FaArrowRight className="achievement-arrow" />
                    </button>
                  ) : (
                    <span className="achievement-highlight">
                      <FaStar />
                      PROUD MOMENT
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>

          {/* FOOTER */}
          <motion.div
            className="achievements-footer"
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span>✦</span>
            Small steps, meaningful milestones, bigger dreams.
            <span>✦</span>
          </motion.div>

        </div>
      </section>

      {/* PREVIEW MODAL */}
      <PreviewModal
        isOpen={selectedImage !== null}
        onClose={() => setSelectedImage(null)}
        image={selectedImage?.preview}
        title={selectedImage?.title}
      />
    </>
  );
}

export default Achievements;
