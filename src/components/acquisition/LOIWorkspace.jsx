// src/components/acquisition/LOIWorkspace.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiUpload, FiZap, FiEye, FiCheck } from 'react-icons/fi';

const LOIWorkspace = ({ onLoiSigned, onOpenViewer }) => {
    const [loiStatus, setLoiStatus] = useState('drafting');
    const [approvals, setApprovals] = useState({ buyer: false, seller: false, legal: false });

    if (approvals.buyer && approvals.seller && loiStatus !== 'signing' && loiStatus !== 'signed') {
        setLoiStatus('signing');
    } else if ((!approvals.buyer || !approvals.seller) && loiStatus === 'signing') {
        setLoiStatus('negotiating');
    }

    if (loiStatus === 'signed') {
        return (
            <motion.div initial={{opacity: 0}} animate={{opacity: 1}} className="p-8 text-center bg-green-50 rounded-lg">
                <h3 className="text-2xl font-bold text-green-700 flex items-center justify-center"><FiCheck className="mr-2"/> Letter of Intent Executed!</h3>
                <p className="text-green-600 mt-2">Congratulations! All parties have signed. You can now proceed to the Closing stage.</p>
            </motion.div>
        );
    }

    return (
        // --- The grid is removed. This is now a simple container with spacing. ---
        <div className="space-y-6">
            <div className="p-4 border rounded-lg bg-white shadow-sm">
                <h4 className="font-bold text-lg flex items-center mb-4"><span className="bg-dark text-white rounded-full h-6 w-6 flex items-center justify-center mr-3 text-sm">1</span> LOI Draft Creation</h4>
                <div className="space-y-2">
                    <button className="w-full flex items-center justify-center gap-2 p-2 border rounded-md hover:bg-light transition-colors"><FiPlus/> Create LOI Draft</button>
                    <button className="w-full flex items-center justify-center gap-2 p-2 border rounded-md hover:bg-light transition-colors"><FiUpload/> Upload PDF/Docx</button>
                    <button className="w-full flex items-center justify-center gap-2 p-2 border rounded-md bg-primary/10 text-primary font-bold hover:bg-primary/20 transition-colors"><FiZap/> Generate with AI</button>
                </div>
            </div>

            <div className="p-4 border rounded-lg bg-white shadow-sm">
                 <h4 className="font-bold text-lg flex items-center mb-4"><span className="bg-dark text-white rounded-full h-6 w-6 flex items-center justify-center mr-3 text-sm">2</span> Document Review & Signing</h4>
                 <button onClick={onOpenViewer} className="w-full flex-1 h-24 bg-gray-50 border rounded-md flex flex-col items-center justify-center mb-4 text-gray-500 hover:bg-light hover:text-primary transition-colors">
                     <FiEye size={24} className="mb-1"/>
                     <p className="font-semibold">Open Live Document Viewer</p>
                 </button>
                 <div className="space-y-2">
                     <button onClick={() => setLoiStatus('signed')} disabled={loiStatus !== 'signing'} className="w-full p-3 border-2 border-primary text-primary font-bold rounded-lg transition-colors hover:bg-primary/10 disabled:border-gray-300 disabled:text-gray-400 disabled:bg-gray-100 disabled:cursor-not-allowed">
                        Sign via Built-In E-Signature
                     </button>
                 </div>
            </div>

            <div className="p-4 border rounded-lg bg-white shadow-sm">
                <h4 className="font-bold text-lg flex items-center mb-4"><span className="bg-dark text-white rounded-full h-6 w-6 flex items-center justify-center mr-3 text-sm">3</span> Final Approval</h4>
                <div className="space-y-3 text-sm">
                    <label className="flex items-center cursor-pointer p-2 rounded-md hover:bg-light"><input type="checkbox" checked={approvals.buyer} onChange={() => setApprovals(p => ({...p, buyer: !p.buyer}))} className="h-4 w-4 rounded mr-3 text-primary focus:ring-primary"/> Buyer approves terms</label>
                    <label className="flex items-center cursor-pointer p-2 rounded-md hover:bg-light"><input type="checkbox" checked={approvals.seller} onChange={() => setApprovals(p => ({...p, seller: !p.seller}))} className="h-4 w-4 rounded mr-2 text-primary focus:ring-primary"/> Seller approves terms</label>
                    <label className="flex items-center cursor-pointer p-2 rounded-md hover:bg-light"><input type="checkbox" checked={approvals.legal} onChange={() => setApprovals(p => ({...p, legal: !p.legal}))} className="h-4 w-4 rounded mr-2 text-primary focus:ring-primary"/> (Optional) Legal reviewed</label>
                </div>
                <div className="mt-4 text-xs bg-light p-3 rounded-md">
                    <p className="font-bold text-dark">AI Summary:</p>
                    <p className="text-gray-600">A plain-English summary of the key terms would appear here before signing.</p>
                </div>
            </div>
        </div>
    );
};

export default LOIWorkspace;