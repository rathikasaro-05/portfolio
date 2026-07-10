import { motion } from "framer-motion";
import { internships } from "../data/portfolio";
import { useState } from "react";
import PreviewModal from "./PreviewModal";

function Internships() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section
      id="internships"
      className="bg-slate-950 text-white py-24 px-8"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold">
            Internship <span className="text-cyan-400">Journey</span>
          </h2>

          <p className="text-gray-400 mt-5">
            My professional learning experiences across multiple domains.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative border-l-4 border-cyan-500 ml-6">

          {internships.map((item, index) => (

            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="mb-14 ml-8 relative"
            >

              {/* Timeline Dot */}
              <div className="absolute -left-12 top-2 w-6 h-6 bg-cyan-400 rounded-full border-4 border-slate-950"></div>

              {/* Card */}
              <div className="bg-slate-900 rounded-2xl border border-slate-700 p-6 hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20 transition">

                <span className="text-cyan-400 font-semibold">
                  {item.duration}
                </span>

                <h3 className="text-2xl font-bold mt-2">
                  {item.company}
                </h3>

                <h4 className="text-blue-300 mt-2">
                  {item.role}
                </h4>

                <p className="text-gray-400 mt-4 leading-7">
                  {item.description}
                </p>

                {/* Preview Button */}
                <button
                  onClick={() => setSelectedImage(item)}
                  className="mt-5 px-4 py-2 rounded-lg bg-cyan-500 text-white hover:bg-cyan-600 transition"
                >
                  Preview
                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

      {/* Preview Modal */}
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