
import { motion, useReducedMotion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaArrowRight,
  FaPaperPlane,
} from "react-icons/fa";
import { contact } from "../data/portfolio";

function Contact() {
  const reduceMotion = useReducedMotion();

  const contactItems = [
    {
      icon: <FaEnvelope />,
      label: "EMAIL ME",
      value: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: <FaPhoneAlt />,
      label: "CALL ME",
      value: contact.phone,
      href: `tel:${contact.phone}`,
    },
    {
      icon: <FaMapMarkerAlt />,
      label: "FIND ME",
      value: contact.location,
      href: null,
    },
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">

        {/* HEADING */}
        <motion.div
          className="contact-heading"
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="contact-eyebrow">LET'S START A CONVERSATION</span>

          <h2>
            Let's Create Something <span>Wonderful.</span>
          </h2>

          <div className="contact-heading-line" />

          <p>
            Have an opportunity, an idea, or simply want to connect?
            I'd love to hear from you.
          </p>
        </motion.div>

        {/* MAIN CONTACT PANEL */}
        <motion.div
          className="contact-panel"
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >

          {/* LEFT SIDE */}
          <div className="contact-details">
            <span className="contact-small-label">GET IN TOUCH</span>

            <h3>
              Let's turn your
              <span> next idea </span>
              into reality.
            </h3>

            <p className="contact-intro">
              I'm open to internship opportunities, collaborations,
              creative projects and meaningful connections.
            </p>

            <div className="contact-info-list">
              {contactItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  className="contact-info-item"
                  initial={reduceMotion ? false : { opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.12, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <div className="contact-info-icon">
                    {item.icon}
                  </div>

                  <div className="contact-info-text">
                    <span>{item.label}</span>

                    {item.href ? (
                      <a href={item.href}>{item.value}</a>
                    ) : (
                      <p>{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="contact-connect">
            <div className="contact-decoration contact-decoration-one" />
            <div className="contact-decoration contact-decoration-two" />

            <div className="contact-connect-content">
              <div className="contact-send-icon">
                <FaPaperPlane />
              </div>

              <span className="contact-small-label">HAVE A PROJECT IN MIND?</span>

              <h3>
                I'd love to
                <span> hear from you.</span>
              </h3>

              <p>
                Every great opportunity starts with a conversation.
                Let's make one happen!
              </p>

              <a
                href={`mailto:${contact.email}`}
                className="contact-email-button"
              >
                Send Me an Email
                <FaArrowRight />
              </a>

              <div className="contact-social-divider">
                <span>OR CONNECT WITH ME</span>
              </div>

              <div className="contact-social-links">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                >
                  <FaGithub />
                  <span>GitHub</span>
                </a>

                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <FaLinkedin />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

        </motion.div>

        {/* BOTTOM NOTE */}
        <motion.div
          className="contact-bottom-note"
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span>✦</span>
          Thank you for visiting my little corner of the internet.
          <span>✦</span>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;
