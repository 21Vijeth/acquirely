// src/components/diligence/DocumentChecklist.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPaperclip, FiUploadCloud, FiClock, FiCheckCircle, FiAlertTriangle, FiZap } from 'react-icons/fi';

const DocumentChecklistItem = ({ doc, onUpload, onRunAnalysis, onShowReport, currentUserRole, responsibleParty }) => {
  const { name, description, status, isPremium } = doc;
  const [file, setFile] = useState(null);

  // --- NEW LOGIC: Determine if the current user can upload ---
  const canUpload = currentUserRole === responsibleParty;

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUploadClick = () => {
    // Pass the responsible party so the parent knows which list to update
    onUpload(doc.id, file.name, responsibleParty);
  };
  
  const statusConfig = {
    'Pending': { icon: FiPaperclip, color: 'text-gray-500', bgColor: 'bg-gray-100' },
    'Uploaded': { icon: FiUploadCloud, color: 'text-blue-500', bgColor: 'bg-blue-100' },
    'AI Reviewing': { icon: FiClock, color: 'text-orange-500', bgColor: 'bg-orange-100', animate: 'animate-spin' },
    'AI Verified': { icon: FiCheckCircle, color: 'text-green-500', bgColor: 'bg-green-100' },
    'Flagged': { icon: FiAlertTriangle, color: 'text-yellow-600', bgColor: 'bg-yellow-100' },
  };

  const currentStatus = statusConfig[status];

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      <div>
        <h5 className="font-bold text-dark">{name}</h5>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      
      <div className="flex items-center gap-2 w-full md:w-auto shrink-0">
        {status === 'Pending' && canUpload && (
          <div className="flex items-center gap-2 w-full">
            <label className="flex-1 cursor-pointer text-center text-sm border-2 border-dashed rounded-lg p-2 hover:bg-light truncate">
              {file ? file.name : 'Select file...'}
              <input type="file" className="hidden" onChange={handleFileChange} />
            </label>
            <button onClick={handleUploadClick} disabled={!file} className="bg-primary text-white font-bold p-2 rounded-lg disabled:bg-gray-300">Upload</button>
          </div>
        )}
        {status !== 'Pending' || !canUpload ? (
           <button onClick={() => status !== 'Pending' && onShowReport(doc.id)} disabled={status === 'Pending'} className={`flex items-center gap-2 text-sm font-semibold px-3 py-2 rounded-full ${currentStatus.bgColor} ${currentStatus.color} disabled:cursor-not-allowed`}>
              <currentStatus.icon className={currentStatus.animate || ''} /> {status}
           </button>
        ) : null}
        {isPremium && status === 'AI Verified' && (
            <button onClick={() => onRunAnalysis(doc.id)} className="flex items-center gap-2 text-sm font-bold px-3 py-2 rounded-full bg-primary/20 text-primary hover:bg-primary/30">
                <FiZap /> Deep Analysis (PRO)
            </button>
        )}
      </div>
    </div>
  );
};

const DocumentChecklist = ({ title, documents, responsibleParty, ...props }) => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <div className="space-y-3">
        {documents.map(doc => (
          <DocumentChecklistItem 
            key={doc.id} 
            doc={doc}
            responsibleParty={responsibleParty}
            {...props}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default DocumentChecklist;