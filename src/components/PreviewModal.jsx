import { motion, AnimatePresence } from "framer-motion";

function PreviewModal({ isOpen, onClose, image, title }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Background */}
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed top-1/2 left-1/2 z-50 w-[90%] max-w-4xl -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-slate-900 border border-cyan-400 overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-slate-700">
              <h2 className="text-2xl font-bold text-white">
                {title}
              </h2>

              <button
                onClick={onClose}
                className="text-white text-3xl hover:text-red-400"
              >
                ×
              </button>
            </div>

            {/* Image */}
            <div className="p-6 flex justify-center">
              <img
                src={image}
                alt={title}
                className="rounded-xl max-h-[70vh] object-contain"
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default PreviewModal;