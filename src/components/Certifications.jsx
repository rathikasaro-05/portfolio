
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { certifications } from "../data/portfolio";
import {
  FaCertificate,
  FaEye,
  FaArrowRight,
} from "react-icons/fa";
import PreviewModal from "./PreviewModal";

function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section id="certifications" className="certifications-section">
        <div className="certifications-container">

          {/* SECTION HEADING */}
          <motion.div
            className="certifications-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="certifications-eyebrow">
              LEARNING & ACHIEVEMENT
            </span>

            <h2>
              My <span>Certifications.</span>
            </h2>

            <div className="certifications-heading-line" />

            <p>
              Certifications that strengthened my technical knowledge,
              expanded my skills and supported my continuous learning journey.
            </p>
          </motion.div>

          {/* CERTIFICATION COUNT */}
          <div className="certifications-topline">
            <span>MY LEARNING MILESTONES</span>
            <span className="certifications-count">
              {String(certifications.length).padStart(2, "0")} CERTIFICATIONS
            </span>
          </div>

          {/* CERTIFICATE GRID */}
          <div className="certifications-grid">
            {certifications.map((certificate, index) => (
              <motion.article
                key={certificate.id ?? `${certificate.title}-${index}`}
                className="certificate-card"
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={reduceMotion ? undefined : { y: -7 }}
              >
                <div className="certificate-card-top">
                  <div className="certificate-icon">
                    <FaCertificate />
                  </div>

                  <span className="certificate-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="certificate-card-content">
                  <span className="certificate-label">
                    CERTIFICATE
                  </span>

                  <h3>{certificate.title}</h3>

                  <p className="certificate-issuer">
                    {certificate.issuer}
                  </p>

                  <div className="certificate-category">
                    {certificate.category}
                  </div>
                </div>

                <div className="certificate-card-footer">
                  {certificate.preview ? (
                    <button
                      type="button"
                      onClick={() => setSelectedCertificate(certificate)}
                      className="certificate-preview-button"
                    >
                      <FaEye />
                      View Certificate
                      <FaArrowRight className="certificate-arrow" />
                    </button>
                  ) : (
                    <span className="certificate-learning-note">
                      <span className="certificate-learning-dot" />
                      LEARNING MILESTONE
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>

          {/* FOOTER MESSAGE */}
          <motion.div
            className="certifications-footer"
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span>✦</span>
            Every new skill is another achievement.
            <span>✦</span>
          </motion.div>

        </div>
      </section>

      {/* PREVIEW MODAL */}
      <PreviewModal
        isOpen={selectedCertificate !== null}
        onClose={() => setSelectedCertificate(null)}
        image={selectedCertificate?.preview}
        title={selectedCertificate?.title}
      />
    </>
  );
}

export default Certifications;