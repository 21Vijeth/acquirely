// src/components/closing/AssetTransfer.jsx
import { useState } from 'react';
import { FiCheck, FiPaperclip, FiLoader, FiDownload, FiAlertTriangle } from 'react-icons/fi';
import { motion } from 'framer-motion';

const MOCK_ASSETS = [
  { id: 1, name: "Domain Name & Website Files", status: 'pending', fileUrl: '#' },
  { id: 2, name: "Customer Database (CSV/Excel)", status: 'pending', fileUrl: '#' },
  { id: 3, name: "Social Media Account Credentials", status: 'pending', fileUrl: '#' },
  { id: 4, name: "Intellectual Property Documents", status: 'pending', fileUrl: '#' },
];

const AssetItem = ({ asset, onUpload, onVerify, onShowReport, currentUserRole, canDownload }) => {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const renderStatusOrAction = () => {
    if (canDownload && asset.status === 'complete') {
        return (
            <a href={asset.fileUrl} download className="flex items-center text-blue-500 hover:underline text-xs font-bold">
              <FiDownload className="mr-1" /> Download
            </a>
        );
    }

    switch (asset.status) {
      case 'pending':
        if (currentUserRole === 'seller') {
          return (
            <div className="flex items-center gap-2 w-full">
              <label className="flex-1 cursor-pointer text-center text-sm border-2 border-dashed rounded-lg p-2 hover:bg-white truncate">
                {file ? file.name : 'Select file...'}
                <input type="file" className="hidden" onChange={handleFileChange} />
              </label>
              <button onClick={() => onUpload(asset.id, file)} disabled={!file} className="text-xs font-bold bg-primary text-white px-3 py-2 rounded-md disabled:bg-gray-300">Upload</button>
            </div>
          );
        }
        return <span className="text-xs text-gray-500 font-semibold px-3">Awaiting Upload</span>;
      
      case 'uploaded':
        return <span className="text-xs font-semibold text-blue-600 flex items-center gap-2 px-3"><FiLoader className="animate-spin" /> AI Validating...</span>;

      case 'verified':
      case 'Flagged':
        if (currentUserRole === 'buyer') {
          return (
            <div className="flex items-center gap-2">
                <button onClick={() => onShowReport(asset.id)} className={`flex items-center gap-1 text-xs font-semibold p-2 rounded-md ${asset.status === 'Flagged' ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' : 'bg-blue-100 text-blue-700 hover:bg-blue-200'}`}>
                    {asset.status === 'Flagged' && <FiAlertTriangle />}
                    AI Report
                </button>
                <button onClick={() => onVerify(asset.id)} className="text-xs font-bold bg-secondary text-white px-3 py-2 rounded-md hover:bg-teal-500">Verify Receipt</button>
            </div>
          );
        }
        return <span className="text-xs text-gray-500 font-semibold px-3">Awaiting Buyer Verification</span>;

      case 'complete':
        return <span className="text-xs font-bold text-green-600 flex items-center gap-2 px-3"><FiCheck /> Complete</span>;
        
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 bg-light rounded-lg gap-3">
      <div className="flex items-center">
        <FiPaperclip className="mr-3 text-gray-500 shrink-0" />
        <p className="font-semibold text-dark">{asset.name}</p>
      </div>
      <div className="flex items-center justify-end gap-2 w-full sm:w-auto shrink-0 min-w-[220px]">
        {renderStatusOrAction()}
      </div>
    </div>
  );
};

const AssetTransfer = ({ onComplete, isComplete, currentUserRole, isDealDone, onShowReport }) => {
  const [assets, setAssets] = useState(MOCK_ASSETS);

  const handleUpload = (assetId, file) => {
    if (!file) return;
    const fileUrl = URL.createObjectURL(file);
    setAssets((prev) => prev.map((a) => (a.id === assetId ? { ...a, status: 'uploaded', fileUrl, report: { flags: null } } : a)));
    setTimeout(() => {
      const finalStatus = Math.random() > 0.8 ? 'Flagged' : 'verified';
      setAssets((prev) => prev.map((a) => (a.id === assetId ? { ...a, status: finalStatus, report: { flags: finalStatus === 'Flagged' ? 'AI detected a potential credential formatting issue.' : null } } : a)));
    }, 2000);
  };

  const handleVerify = (assetId) => {
    setAssets((prev) => prev.map((a) => (a.id === assetId ? { ...a, status: 'complete' } : a)));
  };

  const allAssetsComplete = assets.every((a) => a.status === 'complete');

  return (
    <div>
      <h3 className="text-xl font-bold mb-4">Asset & Data Transfer</h3>
      <p className="text-sm text-gray-600 mb-4">
        Seller must upload assets, AI will validate them, and the Buyer must verify receipt.
      </p>
      <div className="space-y-2 mb-6">
        {assets.map((asset) => (
          <AssetItem key={asset.id} asset={asset} onUpload={handleUpload} onVerify={handleVerify} currentUserRole={currentUserRole} canDownload={isDealDone} onShowReport={onShowReport}/>
        ))}
      </div>

      {!isComplete ? (
        <button onClick={onComplete} disabled={!allAssetsComplete} className="w-full bg-primary text-white font-bold py-3 rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center">
          {allAssetsComplete ? 'Mark Step as Complete' : 'Awaiting All Verifications'}
        </button>
      ) : (
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-bold text-green-600 flex items-center justify-center p-3 bg-green-50 rounded-lg">
          <FiCheck className="mr-2" /> Step Completed
        </motion.p>
      )}

       <div className="mt-4 border-t pt-4">
          <button
            disabled={!isDealDone}
            className="w-full bg-green-600 text-white font-bold py-3 rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center"
          >
            <FiDownload className="mr-2"/>
            {isDealDone ? "Download All Verified Assets" : "Available After Closing is Finalized"}
          </button>
       </div>
    </div>
  );
};

export default AssetTransfer;