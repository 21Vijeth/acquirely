// src/components/diligence/DiligenceProgress.jsx
import { FiClipboard, FiCheckCircle, FiLoader } from 'react-icons/fi';

// A small, reusable progress bar component
const ProgressBar = ({ label, uploaded, total }) => {
  const percentage = total > 0 ? (uploaded / total) * 100 : 0;
  
  return (
    <div className="p-4 rounded-lg bg-light border">
      <div className="flex justify-between items-center mb-1">
        <p className="font-bold text-dark">{label}</p>
        <p className="text-sm font-semibold text-gray-600">{uploaded} / {total} Uploaded</p>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div 
          className="bg-primary h-2.5 rounded-full transition-all duration-500" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};


const DiligenceProgress = ({ sellerDocs, buyerDocs }) => {
  // Calculate progress for seller documents
  const totalSellerDocs = sellerDocs.length;
  const uploadedSellerDocs = sellerDocs.filter(d => d.status !== 'Pending').length;

  // Calculate progress for buyer documents
  const totalBuyerDocs = buyerDocs.length;
  const uploadedBuyerDocs = buyerDocs.filter(d => d.status !== 'Pending').length;

  // Calculate total progress
  const totalDocs = totalSellerDocs + totalBuyerDocs;
  const totalUploaded = uploadedSellerDocs + uploadedBuyerDocs;
  
  const overallStatusIcon = totalUploaded === totalDocs ? <FiCheckCircle className="text-green-500"/> : <FiLoader className="animate-spin text-orange-500"/>;
  const overallStatusText = totalUploaded === totalDocs ? "All documents submitted" : "Awaiting documents";

  return (
    <div>
        <h4 className="font-bold text-md mb-3 flex items-center"><FiClipboard className="mr-2"/> Task Summary</h4>
        <div className="space-y-4">
            <ProgressBar label="Seller Documents" uploaded={uploadedSellerDocs} total={totalSellerDocs} />
            <ProgressBar label="Buyer Documents" uploaded={uploadedBuyerDocs} total={totalBuyerDocs} />
        </div>
        <div className="mt-4 p-3 rounded-lg bg-light text-center">
            <p className="font-bold text-dark flex items-center justify-center">
                {overallStatusIcon}
                <span className="ml-2">{overallStatusText}</span>
            </p>
            <p className="text-sm text-gray-500 mt-1">{totalUploaded} of {totalDocs} total documents are in the system.</p>
        </div>
    </div>
  );
};

export default DiligenceProgress;