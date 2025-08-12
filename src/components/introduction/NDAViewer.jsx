// src/components/introduction/NDAViewer.jsx
import { FiEdit2, FiCheck } from 'react-icons/fi';

const NDAViewer = ({ ndaStatus, onSign, currentUserRole }) => {
  const buyerSigned = ndaStatus.buyerSigned;
  const sellerSigned = ndaStatus.sellerSigned;

  const SignatureSection = ({ role, isSigned }) => {
    const canSign = currentUserRole === role.toLowerCase() && !isSigned;
    
    return (
        <div className="flex-1 p-4 bg-gray-50 rounded-lg">
            <h5 className="font-bold text-dark">{role} Signature</h5>
            <div className="mt-4 h-16 flex items-center justify-center border-b-2 border-gray-300">
                {isSigned && <p className="text-2xl font-serif text-green-600">Digitally Signed</p>}
            </div>
            {canSign ? (
                <button onClick={onSign} className="w-full mt-4 bg-primary text-white font-bold py-2 rounded-lg flex items-center justify-center hover:bg-blue-600">
                    <FiEdit2 className="mr-2"/> E-Sign Agreement
                </button>
            ) : (
                <div className={`w-full mt-4 py-2 rounded-lg flex items-center justify-center font-bold ${isSigned ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-500'}`}>
                    {isSigned ? <><FiCheck className="mr-2"/> Signed</> : "Waiting..."}
                </div>
            )}
        </div>
    );
  };

  return (
    <div>
        <h4 className="font-bold text-lg mb-3">Non-Disclosure Agreement</h4>
        <div className="p-4 border rounded-lg h-32 overflow-y-auto text-xs text-gray-600 bg-light">
            <p>This Non-Disclosure Agreement is entered into by and between [Buyer Name] ("Receiving Party") and [Seller Name] ("Disclosing Party")... (mock legal text continues)... All information shared within this deal room is considered confidential.</p>
        </div>
        <div className="flex gap-4 mt-4">
            <SignatureSection role="Buyer" isSigned={buyerSigned} />
            <SignatureSection role="Seller" isSigned={sellerSigned} />
        </div>
    </div>
  );
};

export default NDAViewer;