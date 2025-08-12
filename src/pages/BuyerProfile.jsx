// src/pages/BuyerProfile.jsx
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';

const BuyerProfile = () => {
  const { id } = useParams(); // Get the ID from the URL (e.g., /buyer/1755002659549)
  
  // --- THIS IS THE KEY FIX ---
  // 1. Read the LIVE data from localStorage, not the static JSON file.
  // We also provide a fallback to an empty array if localStorage is empty.
  const allBuyers = JSON.parse(localStorage.getItem('buyers')) || [];

  // 2. Find the specific buyer from this live data.
  // We use Number(id) to ensure the types match (ID from URL is a string).
  const buyer = allBuyers.find(b => b.id === Number(id));

  // If no buyer is found in the live data, show the "not found" message.
  if (!buyer) {
    return (
        <div className="text-center">
            <h1 className="text-2xl font-bold text-dark">Buyer not found.</h1>
            <p className="text-gray-600">The profile you are looking for may have been removed or the link is incorrect.</p>
            <Link to="/" className="text-primary font-bold mt-4 inline-block">Return Home</Link>
        </div>
    );
  }

  // --- NEW, richer profile design ---
  return (
    <div>
        <Link to={-1} className="flex items-center text-gray-500 hover:text-dark font-semibold mb-4">
            <FiArrowLeft className="mr-2"/> Back to Dashboard
        </Link>

        <motion.div 
          className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
            <div className="flex flex-col md:flex-row items-start gap-8">
                {/* Profile Picture and Name */}
                <div className="text-center shrink-0">
                    <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto flex items-center justify-center">
                        <span className="text-4xl font-bold text-gray-500">{buyer.name ? buyer.name.charAt(0) : '?'}</span>
                    </div>
                    <h2 className="text-3xl font-bold text-dark mt-4">{buyer.name}</h2>
                    <p className="text-gray-500">{buyer.email || 'Email not provided'}</p>
                </div>

                {/* Details Section */}
                <div className="w-full">
                    <h3 className="text-xl font-bold text-dark border-b pb-2 mb-4">Acquisition Criteria</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 text-sm">
                        <div><p className="text-gray-500">Industries of Interest</p><p className="font-bold text-primary">{buyer.industryInterest}</p></div>
                        <div><p className="text-gray-500">Budget Range</p><p className="font-bold">{buyer.budgetRange}</p></div>
                        <div><p className="text-gray-500">Ideal Location</p><p className="font-bold">{buyer.location || 'Flexible'}</p></div>
                        <div><p className="text-gray-500">Acquisition Timeline</p><p className="font-bold">{buyer.timeline}</p></div>
                    </div>

                    <h3 className="text-xl font-bold text-dark border-b pb-2 mb-4">Buyer Background</h3>
                     <div className="space-y-4 mb-8 text-sm">
                        <div>
                            <p className="text-gray-500">Acquisition History</p>
                            <p className="text-dark">{buyer.acquisitionHistory || 'This appears to be the first acquisition on our platform.'}</p>
                        </div>
                         <div>
                            <p className="text-gray-500">Motivation</p>
                            <p className="text-dark">{buyer.motivation || 'Looking to expand portfolio with a high-growth business.'}</p>
                        </div>
                    </div>
                    
                    <div className="bg-light p-4 rounded-lg">
                        <h4 className="font-bold text-dark">AI-Powered Summary</h4>
                        <p className="text-gray-700 italic text-sm">This buyer has a strong interest in {buyer.industryInterest} and is looking to close a deal within their specified timeline. Financials appear to be in order for a deal in the {buyer.budgetRange} range.</p>
                    </div>
                </div>
            </div>

            <div className="mt-8 pt-6 border-t flex items-center justify-end space-x-4">
                <button className="bg-red-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-red-600 transition-colors">Reject</button>
                <Link to={`/deal/${buyer.id}`} className="bg-green-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-600 transition-colors">
                    Accept & Start Deal
                </Link>
            </div>
        </motion.div>
    </div>
  );
};

export default BuyerProfile;