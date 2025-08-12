// src/components/acquisition/LOIViewerModal.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMessageSquare } from 'react-icons/fi';

const LOIViewerModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col"
          initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex justify-between items-center p-4 border-b shrink-0">
            <h2 className="text-xl font-bold text-dark">Letter of Intent - In Review</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-dark transition-colors"><FiX size={24} /></button>
          </div>

          {/* Main Content Grid */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 overflow-hidden">
            {/* Document Viewer (Left 2/3) */}
            <div className="md:col-span-2 p-8 overflow-y-auto bg-light">
              <div className="max-w-2xl mx-auto bg-white p-12 shadow-lg rounded-lg">
                <h1 className="text-3xl font-bold text-center mb-8">Letter of Intent</h1>
                <div className="space-y-6 text-gray-800">
                  <p>This Letter of Intent ("LOI") outlines the proposed terms for the acquisition of <span className="font-bold">YourBiz</span> ("Seller") by <span className="font-bold">Innovate Capital</span> ("Buyer").</p>
                  <div>
                    <h3 className="font-bold text-lg mb-2">1. Purchase Price</h3>
                    <p>The total purchase price offered is <span className="font-bold">$1,500,000 USD</span>, payable in cash at closing.</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">2. Exclusivity Period</h3>
                    <p>Upon execution of this LOI, Seller agrees to an exclusive negotiation period of <del className="text-red-500 bg-red-100 px-1 rounded">90 days</del> <span className="bg-green-100 text-green-800 px-1 rounded font-semibold">60 days</span>.</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-2">3. Confidentiality</h3>
                    <p>All terms of this LOI and all information shared during due diligence shall remain strictly confidential.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Comments Sidebar (Right 1/3) */}
            <div className="p-6 overflow-y-auto border-l">
              <h3 className="font-bold text-lg mb-4">Comments & Revisions</h3>
              <div className="space-y-4">
                <div className="bg-light p-3 rounded-lg">
                  <p className="text-xs text-gray-500">Seller commented on "Exclusivity Period"</p>
                  <p className="text-sm mt-1">"90 days feels a bit long for an exclusive period. Could we revise this to 60 days to keep the deal moving?"</p>
                </div>
                 <div className="bg-light p-3 rounded-lg">
                  <p className="text-xs text-gray-500">Buyer replied</p>
                  <p className="text-sm mt-1">"Agreed, 60 days is reasonable. I've updated the draft."</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LOIViewerModal;