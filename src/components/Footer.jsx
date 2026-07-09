import { FaGithub, FaLinkedin, FaEnvelope, FaHeart } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-white py-10">

      <div className="max-w-7xl mx-auto px-8">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div>

            <h2 className="text-2xl font-bold text-cyan-400">
              Rathika Saravanan
            </h2>

            <p className="text-gray-400 mt-2">
              Aspiring Software Developer • Cloud Enthusiast • UI/UX Designer
            </p>

          </div>

          <div className="flex gap-6 text-2xl">

            <a
              href="https://github.com/rathikasaro-05"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/rathika-saravanan-2b0086324"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:rathikasaravanan051005@gmail.com"
              className="hover:text-cyan-400 transition"
            >
              <FaEnvelope />
            </a>

          </div>

        </div>

        <hr className="border-slate-800 my-8" />

        <p className="text-center text-gray-500 flex justify-center items-center gap-2">
          Made by Rathika Saravanan © {new Date().getFullYear()}
        </p>

      </div>

    </footer>
  );
}

export default Footer;