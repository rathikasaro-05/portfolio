import { motion } from "framer-motion";
import { achievements } from "../data/portfolio";
import { FaTrophy } from "react-icons/fa";
import { useState } from "react";
import PreviewModal from "./PreviewModal";

function Achievements() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section
      id="achievements"
      className="bg-slate-950 text-white py-24 px-8"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold">
            My <span className="text-cyan-400">Achievements</span>
          </h2>

          <p className="text-gray-400 mt-5">
            Events, competitions and accomplishments throughout my academic journey.
          </p>
        </motion.div>

        {/* Achievement Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {achievements.map((item, index) => (

            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="bg-slate-900 border border-slate-700 rounded-2xl p-8 hover:border-yellow-400 hover:shadow-[0_0_35px_rgba(250,204,21,0.3)] transition-all"
            >

              <div className="text-5xl text-yellow-400 mb-6">
                <FaTrophy />
              </div>

              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>

              <p className="text-cyan-400 mt-3">
                {item.organization}
              </p>

              <p className="text-gray-400 mt-5 leading-7">
                {item.description}
              </p>

              <span className="inline-block mt-6 bg-yellow-500/20 text-yellow-300 px-4 py-2 rounded-full">
                {item.year}
              </span>

              {/* Preview Button */}
              <button
                onClick={() => setSelectedImage(item)}
                className="mt-6 w-full bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-xl font-semibold transition"
              >
                Preview
              </button>

            </motion.div>

          ))}

        </div>

      </div>

      {/* Preview Modal */}
      <PreviewModal
        isOpen={selectedImage !== null}
        onClose={() => setSelectedImage(null)}
        image={selectedImage?.preview}
        title={selectedImage?.title}
      />
    </section>
  );
}

export default Achievements;