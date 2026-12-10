
import { motion, AnimatePresence } from "framer-motion";

function PreviewModal({ isOpen, onClose, image, title }) {
  const isPDF = image?.toLowerCase().endsWith(".pdf");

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
            className="fixed top-1/2 left-1/2 z-50 w-[90%] max-w-4xl -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-[#fff1f7] border border-pink-200 overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-pink-200">
              <h2 className="text-2xl font-bold text-[#493747]">
                {title}
              </h2>

              <button
                onClick={onClose}
                className="text-[#493747] text-3xl hover:text-pink-500"
              >
                ×
              </button>
            </div>

            {/* Certificate Preview */}
            <div className="p-4 flex justify-center items-center bg-[#fff8fb]">
              {isPDF ? (
                <iframe
                  src={image}
                  title={title}
                  className="w-full h-[70vh] rounded-xl border-0"
                />
              ) : (
                <img
                  src={image}
                  alt={title}
                  className="rounded-xl max-h-[70vh] max-w-full object-contain"
                />
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default PreviewModal;
