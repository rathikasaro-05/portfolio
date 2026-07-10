import { motion } from "framer-motion";
import { useState } from "react";
import { certifications } from "../data/portfolio";
import { FaCertificate } from "react-icons/fa";
import PreviewModal from "./PreviewModal";

function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <>
      <section
        id="certifications"
        className="bg-slate-900 text-white py-24 px-8"
      >
        <div className="max-w-7xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl font-bold">
              My <span className="text-cyan-400">Certifications</span>
            </h2>

            <p className="text-gray-400 mt-5">
              Certifications that strengthened my technical knowledge and practical skills.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {certifications.map((certificate, index) => (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  scale: 1.03,
                }}
                className="bg-slate-950 border border-slate-700 rounded-2xl p-8 hover:border-cyan-400 hover:shadow-[0_0_40px_rgba(34,211,238,0.25)] transition-all"
              >

                <div className="text-5xl text-cyan-400 mb-6">
                  <FaCertificate />
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {certificate.title}
                </h3>

                <p className="text-blue-300">
                  {certificate.issuer}
                </p>

                <span className="inline-block mt-5 px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-300 text-sm">
                  {certificate.category}
                </span>

                {certificate.preview && (
                  <button
                    onClick={() => setSelectedCertificate(certificate)}
                    className="mt-6 w-full bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-xl font-semibold transition"
                  >
                    Preview
                  </button>
                )}

              </motion.div>

            ))}

          </div>

        </div>
      </section>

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