import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Hero() {
  const roles = [
    "Software Developer",
    "Python Developer",
    "Cloud Enthusiast",
    "UI/UX Designer",
    "Frontend Developer",
  ];

  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen bg-slate-950 text-white flex items-center">
      <div className="max-w-7xl mx-auto px-8 py-20 w-full">

        <div className="grid md:grid-cols-2 items-center gap-20">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            <p className="text-cyan-400 text-xl font-medium mb-4">
              Hello, I'm 👋
            </p>

            <h1 className="text-6xl md:text-7xl font-black leading-tight">
              Rathika
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Saravanan
              </span>
            </h1>

            <motion.h2
              key={roleIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-6 text-3xl text-cyan-400 font-semibold"
            >
              {roles[roleIndex]}
            </motion.h2>

            <p className="mt-6 text-gray-400 text-lg leading-8 max-w-xl">
              Passionate Information Technology student with internship
              experience in Cloud Computing, Data Analytics, UI/UX Design,
              and Database Systems. I enjoy building modern web applications
              and solving real-world problems through technology.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-5">

              <a
                href="#projects"
                className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-semibold transition duration-300 hover:scale-105 shadow-lg shadow-blue-600/30"
              >
                🚀 View Projects
              </a>

              <a
                href="/resume/Rathika_Saravanan_Resume.pdf"
                download
                className="border border-blue-500 px-8 py-4 rounded-xl font-semibold hover:bg-blue-600 transition duration-300 hover:scale-105"
              >
                📄 Download Resume
              </a>

            </div>

            {/* Social Icons */}
            <div className="flex gap-8 mt-10 text-3xl">

              <a
                href="https://github.com/rathikasaro-05"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-400 transition duration-300 hover:scale-125"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/rathika-saravanan-2b0086324"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-400 transition duration-300 hover:scale-125"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:rathikasaravanan051005@gmail.com"
                className="hover:text-cyan-400 transition duration-300 hover:scale-125"
              >
                <FaEnvelope />
              </a>

            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{
              opacity: 1,
              x: 0,
              y: [0, -15, 0],
            }}
            transition={{
              opacity: { duration: 1 },
              x: { duration: 1 },
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            className="flex justify-center"
          >
            <div className="relative">

              <div className="absolute inset-0 rounded-full bg-blue-500 blur-3xl opacity-30"></div>

              <img
                src="/hero.png"
                alt="Rathika Saravanan"
                className="relative w-80 h-80 md:w-96 md:h-96 rounded-full object-cover border-4 border-blue-500 shadow-[0_0_60px_rgba(59,130,246,0.6)]"
              />

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Hero;