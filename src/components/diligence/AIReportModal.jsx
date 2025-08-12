// src/components/diligence/AIReportModal.jsx
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckCircle, FiAlertTriangle, FiZap, FiX } from 'react-icons/fi';

// This component now contains all the logic from the old Modal.jsx
const AIReportModal = ({ isOpen, onClose, doc, onUpgrade }) => {
  if (!doc) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="ai-report-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl"
            onClick={e => e.stopPropagation()} // Prevent closing modal when clicking inside
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-2xl font-bold text-dark">{`AI Analysis: ${doc.fileName || doc.name}`}</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-dark transition-colors">
                <FiX size={24} />
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="p-6 max-h-[70vh] overflow-y-auto">
                <div className="space-y-4">
                    <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                        <h4 className="font-bold text-green-800 flex items-center"><FiCheckCircle className="mr-2"/> Basic Verification</h4>
                        <p className="text-green-700">Document format is valid and key data points (e.g., dates, totals) are consistent. No immediate structural issues found.</p>
                    </div>
                    <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
                        <h4 className="font-bold text-yellow-800 flex items-center"><FiAlertTriangle className="mr-2"/> AI-Identified Flags</h4>
                        <p className="text-yellow-700">{doc.report?.flags || "No critical flags detected in the basic scan."}</p>
                    </div>
                    <div className="relative bg-light p-6 rounded-lg overflow-hidden">
                        <div className="blur-sm pointer-events-none">
                            <h4 className="font-bold text-dark flex items-center"><FiZap className="mr-2 text-primary"/> Premium Analysis</h4>
                            <p className="text-gray-600">Comparison with industry benchmarks shows revenue growth is slightly below average for the SaaS sector.</p>
                            <p className="text-gray-600 mt-2">Valuation multiple appears to be 15% higher than similar recent transactions.</p>
                        </div>
                        <div className="absolute inset-0 bg-white/80 flex flex-col items-center justify-center text-center p-4">
                            <FiZap size={32} className="text-primary mb-2"/>
                            <h4 className="font-bold text-lg text-dark">Unlock Deep Analysis</h4>
                            <p className="text-gray-600 text-sm mb-4">Get valuation comps, anomaly detection, and full risk assessment.</p>
                            <button onClick={onUpgrade} className="bg-primary text-white font-bold px-6 py-2 rounded-lg hover:bg-blue-600 transition-transform hover:scale-105">Upgrade to Pro</button>
                        </div>
                    </div>
                </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AIReportModal;