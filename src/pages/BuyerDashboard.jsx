import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import SellerCard from '../components/SellerCard';

const BuyerDashboard = ({ allSellers, matches }) => {
  // Get the current buyer's ID from the URL
  const { id } = useParams(); 
  
  // Find the active buyer's data from localStorage
  const allBuyers = JSON.parse(localStorage.getItem('buyers')) || [];
  const activeBuyer = allBuyers.find(b => b.id === Number(id));

  // A guard clause to handle cases where the user isn't a valid buyer
  if (!activeBuyer) {
    return <div className="text-center p-8 bg-white rounded-lg shadow">Please create a buyer profile first.</div>;
  }

  // --- THIS IS THE KEY LOGIC CHANGE ---
  // 1. Find all matches that belong to the current active buyer.
  const confirmedMatchesForThisBuyer = matches.filter(match => match.buyerId === activeBuyer.id);

  // 2. For each of those confirmed matches, get the full seller details.
  const matchedSellers = confirmedMatchesForThisBuyer.map(match => {
    return allSellers.find(seller => seller.id === match.sellerId);
  }).filter(Boolean); // Using .filter(Boolean) is a robust way to remove any undefined entries if a seller wasn't found.


  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      {/* Section 1: Buyer's Criteria (No change here) */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold text-dark mb-4">Your Acquisition Profile</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div><p className="text-sm text-gray-500">Industries</p><p className="font-bold">{activeBuyer.industryInterest || 'N/A'}</p></div>
          <div><p className="text-sm text-gray-500">Budget</p><p className="font-bold">{activeBuyer.budgetRange || 'N/A'}</p></div>
          <div><p className="text-sm text-gray-500">Timeline</p><p className="font-bold">{activeBuyer.timeline || 'N/A'}</p></div>
        </div>
      </div>

      {/* Section 2: Matched Opportunities (This section now uses the new logic) */}
      <div>
        <h2 className="text-2xl font-bold text-dark mb-4">Accepted Opportunities</h2>
        
        {/* If there are accepted matches, show them */}
        {matchedSellers.length > 0 ? (
          <div className="space-y-6">
            {matchedSellers.map(seller => (
              // Every card shown here is a match, so isMatch is always true
              <SellerCard key={seller.id} seller={seller} isMatch={true} />
            ))}
          </div>
        ) : (
          // If there are no accepted matches yet, show a helpful message
          <div className="bg-white p-8 rounded-lg shadow-sm text-center">
            <p className="text-gray-600 text-lg">Your profile is active!</p>
            <p className="text-gray-500 mt-2">When a seller accepts your profile, their business will appear here as a new opportunity.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default BuyerDashboard;