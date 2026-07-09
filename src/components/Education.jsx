import { motion } from "framer-motion";

function Education() {
  return (
    <section
      id="education"
      className="min-h-screen bg-slate-950 text-white py-20"
    >
      <div className="max-w-6xl mx-auto px-8">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold text-blue-400 mb-16 text-center"
        >
          Education
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 hover:border-blue-500 transition">
            <h3 className="text-2xl font-bold">
              B.Tech - Information Technology
            </h3>

            <p className="text-blue-400 mt-3">
              SRM Madurai College for Engineering and Technology
            </p>

            <p className="mt-3 text-gray-400">
              2023 - 2027
            </p>

            <p className="mt-3">
              CGPA : <span className="text-blue-400">7.9</span>
            </p>
          </div>

          <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 hover:border-blue-500 transition">
            <h3 className="text-2xl font-bold">
              Higher Secondary
            </h3>

            <p className="text-blue-400 mt-3">
              CEOA Matriculation Higher Secondary School
            </p>

            <p className="mt-3 text-gray-400">
              2022 - 2023
            </p>

            <p className="mt-3">
              Percentage : <span className="text-blue-400">80%</span>
            </p>
          </div>

          <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 hover:border-blue-500 transition">
            <h3 className="text-2xl font-bold">
              Secondary School
            </h3>

            <p className="text-blue-400 mt-3">
              Sri Aurobindo Mira Universal School
            </p>

            <p className="mt-3 text-gray-400">
              2020 - 2021
            </p>

            <p className="mt-3">
              Percentage : <span className="text-blue-400">77%</span>
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Education;