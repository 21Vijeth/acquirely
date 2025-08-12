// src/components/SellerCard.jsx
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiClock, FiEye } from 'react-icons/fi';

const SellerCard = ({ seller, isMatch }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-6 rounded-lg shadow-md w-full"
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-bold text-primary">{seller.businessType}</p>
          <h3 className="text-2xl font-bold text-dark">{seller.businessName || "A Great Business"}</h3>
        </div>
        <div className="text-right">
          <p className="font-semibold text-dark">{seller.revenueRange}</p>
          <p className="text-sm text-gray-500">Annual Revenue</p>
        </div>
      </div>
      <p className="text-gray-600 mt-2 mb-4">{`Reason for selling: ${seller.reasonForSelling}`}</p>
      
      {/* --- THIS IS THE KEY CHANGE --- */}
      {/* The "View Full Profile" link is now added */}
      <div className="border-t pt-4 mt-4 flex justify-between items-center">
        {isMatch ? (
            <p className="flex items-center font-bold text-green-500">
              <FiCheckCircle className="mr-2" />
              Match Accepted!
            </p>
        ) : (
            <p className="flex items-center text-gray-500">
              <FiClock className="mr-2" />
              Pending Seller Approval
            </p>
        )}

        <div className="flex items-center gap-4">
            <Link 
                to={`/seller/${seller.id}`} // Link to the new profile page
                className="text-primary font-bold hover:underline flex items-center text-sm"
            >
                <FiEye className="mr-1"/> View Full Profile
            </Link>
            {isMatch && (
                <Link 
                  to={`/deal/${seller.id}`}
                  className="bg-primary text-white font-bold py-2 px-4 rounded-lg flex items-center hover:bg-blue-600"
                >
                  Enter Deal Room <FiArrowRight className="ml-2" />
                </Link>
            )}
        </div>
      </div>
    </motion.div>
  );
};

export default SellerCard;