// src/pages/SellerProfile.jsx
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiTag, FiDollarSign, FiBriefcase, FiAlertCircle } from 'react-icons/fi';

const SellerProfile = () => {
  const { id } = useParams();
  
  // Read the LIVE data from localStorage
  const allSellers = JSON.parse(localStorage.getItem('sellers')) || [];
  const seller = allSellers.find(s => s.id === Number(id));

  if (!seller) {
    return (
        <div className="text-center">
            <h1 className="text-2xl font-bold text-dark">Business Profile Not Found.</h1>
            <p className="text-gray-600">This listing may have been removed or the link is incorrect.</p>
            <Link to="/" className="text-primary font-bold mt-4 inline-block">Return Home</Link>
        </div>
    );
  }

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
                {/* Business Logo Placeholder */}
                <div className="text-center shrink-0">
                    <div className="w-32 h-32 bg-gray-200 rounded-lg mx-auto flex items-center justify-center">
                        <FiBriefcase size={64} className="text-gray-400"/>
                    </div>
                </div>

                {/* Details Section */}
                <div className="w-full">
                    <p className="font-bold text-primary mb-1 flex items-center"><FiTag className="mr-2"/> {seller.businessType}</p>
                    <h2 className="text-4xl font-bold text-dark">{seller.businessName}</h2>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-6 text-sm">
                        <div>
                            <p className="text-gray-500">Annual Revenue</p>
                            <p className="font-bold text-2xl text-green-600">{seller.revenueRange}</p>
                        </div>
                        <div>
                            <p className="text-gray-500">Deal Urgency</p>
                            <p className="font-bold text-lg">{seller.dealUrgency || 'Moderate'}</p>
                        </div>
                    </div>

                    <h3 className="text-xl font-bold text-dark border-b pb-2 mb-4">Listing Details</h3>
                     <div className="space-y-4 mb-8 text-sm">
                        <div>
                            <p className="text-gray-500 font-semibold">Reason for Selling</p>
                            <p className="text-dark">{seller.reasonForSelling}</p>
                        </div>
                         <div>
                            <p className="text-gray-500 font-semibold">Key Assets Included</p>
                            <p className="text-dark">{seller.keyAssets || 'Proprietary software, established brand, and customer lists.'}</p>
                        </div>
                    </div>
                    
                    <div className="bg-light p-4 rounded-lg">
                        <h4 className="font-bold text-dark flex items-center"><FiAlertCircle className="mr-2"/> AI-Powered Summary</h4>
                        <p className="text-gray-700 italic text-sm">This is a {seller.businessType} business with a reported revenue of {seller.revenueRange}. The seller's stated reason for selling is "{seller.reasonForSelling}", which is a common motivation for transactions of this type.</p>
                    </div>
                </div>
            </div>
        </motion.div>
    </div>
  );
};

export default SellerProfile;