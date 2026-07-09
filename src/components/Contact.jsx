import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { contact } from "../data/portfolio";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-900 text-white py-24 px-8"
    >
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold">
            Contact <span className="text-cyan-400">Me</span>
          </h2>

          <p className="text-gray-400 mt-5 text-lg">
            I'm always open to internships, collaborations, and exciting opportunities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-slate-950 border border-slate-700 rounded-3xl p-10 hover:border-cyan-400 hover:shadow-[0_0_40px_rgba(34,211,238,0.2)] transition-all"
        >

          <div className="grid md:grid-cols-2 gap-10">

            <div className="space-y-8">

              <div className="flex items-center gap-5">
                <FaEnvelope className="text-cyan-400 text-2xl" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-gray-400 hover:text-cyan-400"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <FaPhoneAlt className="text-cyan-400 text-2xl" />
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <a
                    href={`tel:${contact.phone}`}
                    className="text-gray-400 hover:text-cyan-400"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <FaMapMarkerAlt className="text-cyan-400 text-2xl" />
                <div>
                  <h3 className="font-semibold">Location</h3>
                  <p className="text-gray-400">{contact.location}</p>
                </div>
              </div>

            </div>

            <div className="flex flex-col justify-center items-center">

              <h3 className="text-2xl font-bold mb-8">
                Connect With Me
              </h3>

              <div className="flex gap-8 text-4xl">

                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-400 hover:scale-125 transition-all"
                >
                  <FaGithub />
                </a>

                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-400 hover:scale-125 transition-all"
                >
                  <FaLinkedin />
                </a>

              </div>

              <a
                href={`mailto:${contact.email}`}
                className="mt-10 bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold transition"
              >
                Send Email
              </a>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Contact;