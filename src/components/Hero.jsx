
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from "react-icons/fa";

const roles = [
  "Software Developer",
  "Python Developer",
  "Cloud Enthusiast",
  "UI/UX Designer",
  "Frontend Developer",
];

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;

    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [reduceMotion]);

  return (
    <section id="home" className="hero-section">
      <div className="hero-decoration hero-decoration-one" />
      <div className="hero-decoration hero-decoration-two" />
      <div className="hero-decoration hero-decoration-three" />

      <div className="hero-container">
        <div className="hero-grid">

          {/* LEFT CONTENT */}
          <motion.div
            className="hero-content"
            initial={reduceMotion ? false : { opacity: 0, x: -45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              className="hero-greeting"
              initial={reduceMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <span className="greeting-dot" />
              Hello, I'm Rathika 👋
            </motion.div>

            <h1 className="hero-name">
              Rathika
              <span>Saravanan.</span>
            </h1>

            <div className="hero-role-wrapper">
              <span className="role-prefix">I'm an</span>

              <div className="hero-role" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -15 }}
                    transition={{ duration: 0.35 }}
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <p className="hero-description">
              Passionate Information Technology student with internship
              experience in Cloud Computing, Data Analytics, UI/UX Design,
              and Database Systems. I enjoy building modern web applications
              and solving real-world problems through technology.
            </p>

            <div className="hero-buttons">
              <motion.a
                href="#projects"
                className="hero-button hero-button-primary"
                whileHover={reduceMotion ? undefined : { y: -4, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                🚀 View Projects
                <span>↗</span>
              </motion.a>

              <motion.a
                href="/resume/Rathika_Saravanan_Resume.pdf"
                download
                className="hero-button hero-button-secondary"
                whileHover={reduceMotion ? undefined : { y: -4 }}
                whileTap={{ scale: 0.97 }}
              >
                📄 Download Resume
              </motion.a>
            </div>

            <div className="hero-social-area">
              <span className="social-label">LET'S CONNECT</span>

              <div className="hero-socials">
                <motion.a
                  href="https://github.com/rathikasaro-05"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  whileHover={reduceMotion ? undefined : { y: -5, scale: 1.12 }}
                >
                  <FaGithub />
                </motion.a>

                <motion.a
                  href="https://www.linkedin.com/in/rathika-saravanan-2b0086324"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  whileHover={reduceMotion ? undefined : { y: -5, scale: 1.12 }}
                >
                  <FaLinkedin />
                </motion.a>

                <motion.a
                  href="mailto:rathikasaravanan051005@gmail.com"
                  aria-label="Email"
                  whileHover={reduceMotion ? undefined : { y: -5, scale: 1.12 }}
                >
                  <FaEnvelope />
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* RIGHT PROFILE IMAGE */}
          <motion.div
            className="hero-image-area"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.85, x: 35 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          >
            <div className="hero-image-glow" />

            <motion.div
              className="hero-image-frame"
              animate={reduceMotion ? undefined : { y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="hero-image-inner">
                <img
                  src="/hero.png"
                  alt="Rathika Saravanan"
                  className="hero-image"
                />
              </div>
            </motion.div>

            <motion.div
              className="hero-floating-card"
              initial={reduceMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
            >
              <span className="floating-card-icon">✦</span>
              <span>Creating with passion</span>
            </motion.div>

            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
          </motion.div>
        </div>

        <motion.a
          href="#about"
          className="hero-scroll"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span>Scroll to explore</span>
          <FaArrowDown />
        </motion.a>
      </div>
    </section>
  );
}

export default Hero;
