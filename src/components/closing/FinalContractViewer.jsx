// src/components/closing/FinalContractViewer.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUploadCloud, FiFileText, FiLoader, FiAlertCircle, FiZap, FiCheck } from 'react-icons/fi';

const FinalContractViewer = ({ onComplete, isComplete }) => {
    const [docStatus, setDocStatus] = useState('pending'); // pending -> uploaded -> analyzing -> complete
    const [aiAlert, setAiAlert] = useState(null);

    const handleUpload = () => {
        setDocStatus('uploaded');
        setTimeout(() => {
            setDocStatus('analyzing');
            setTimeout(() => {
                setDocStatus('complete');
                setAiAlert({
                    title: "AI Alert: Minor Discrepancy Found",
                    details: "Clause 3.2 (Liabilities) differs from the terms agreed upon in the LOI.",
                });
            }, 2500);
        }, 500);
    };

    if (isComplete) {
        return <motion.p initial={{opacity:0}} animate={{opacity:1}} className="font-bold text-green-600 flex items-center justify-center p-3 bg-green-50 rounded-lg"><FiCheck className="mr-2"/> Step Completed</motion.p>;
    }

    return (
        <div>
            <h3 className="text-xl font-bold mb-4">Final Purchase Agreement</h3>
            <div className="h-48 bg-gray-100 border rounded-md flex items-center justify-center mb-4">
                {docStatus === 'pending' && <p className="text-gray-400">Please upload the final agreement.</p>}
                {docStatus === 'uploaded' && <p className="text-gray-500 font-semibold flex items-center"><FiFileText className="mr-2"/> Final_Agreement_v3.pdf</p>}
                {docStatus === 'analyzing' && <div className="text-center"><FiLoader className="animate-spin text-primary mx-auto" size={32} /><p className="mt-2 text-sm font-semibold">AI is analyzing...</p></div>}
                {docStatus === 'complete' && <p className="text-gray-500 font-semibold flex items-center"><FiFileText className="mr-2"/> Final_Agreement_v3.pdf (Ready for Review)</p>}
            </div>

            <AnimatePresence>
                {aiAlert && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                        className="bg-yellow-50 border-l-4 border-yellow-500 p-3 rounded-r-lg mb-4"
                    >
                        <p className="font-bold text-yellow-800 flex items-center"><FiAlertCircle className="mr-2"/> {aiAlert.title}</p>
                        <p className="text-sm text-yellow-700">{aiAlert.details} 
                            <button onClick={() => alert('Upgrade to Pro to compare versions!')} className="ml-1 font-bold underline flex items-center">
                                Compare Versions <FiZap size={12} className="ml-1 text-orange-500"/>
                            </button>
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
            
            {docStatus === 'pending' && <button onClick={handleUpload} className="w-full bg-gray-600 text-white font-bold py-3 rounded-lg flex items-center justify-center hover:bg-gray-700"><FiUploadCloud className="mr-2"/> Upload Final Agreement</button>}
            {docStatus === 'complete' && <button onClick={onComplete} className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-blue-600">Mark as Reviewed & Agreed</button>}
            {(docStatus === 'uploaded' || docStatus === 'analyzing') && <button disabled className="w-full bg-gray-300 text-gray-500 font-bold py-3 rounded-lg cursor-not-allowed">Awaiting AI Analysis...</button>}
        </div>
    );
};

export default FinalContractViewer;