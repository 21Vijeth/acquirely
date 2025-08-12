import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import BuyerCard from '../components/BuyerCard';
import { AnimatePresence } from 'framer-motion';
import { FiCheck, FiX, FiArrowRight, FiUserCheck } from 'react-icons/fi';

// This is a small, reusable component for items in the sidebar. It remains unchanged.
const AcceptedBuyerItem = ({ buyer }) => (
  <div className="bg-gray-100 p-3 rounded-lg flex justify-between items-center hover:bg-gray-200 transition-colors duration-200">
    <div>
      <p className="font-bold text-dark text-sm">{buyer.name}</p>
      <p className="text-xs text-gray-600">{buyer.industryInterest}</p>
    </div>
    <Link 
      to={`/deal/${buyer.id}`}
      className="bg-primary text-white font-bold py-1 px-2 rounded-md flex items-center text-xs hover:bg-blue-600"
    >
      Deal Room <FiArrowRight className="ml-1" />
    </Link>
  </div>
);

const SellerDashboard = ({ allSellers, allBuyers, matches, onAcceptMatch, initialMatches }) => {
  const { id } = useParams();
  const activeSeller = allSellers.find(s => s.id === Number(id));

  // The state and logic for calculating pending vs accepted buyers is correct and does not change.
  const [pendingReviewBuyers, setPendingReviewBuyers] = useState([]);
  const [acceptedBuyerProfiles, setAcceptedBuyerProfiles] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (activeSeller) {
      const acceptedBuyerIds = matches.filter(m => m.sellerId === activeSeller.id).map(m => m.buyerId);
      const acceptedProfiles = allBuyers.filter(b => acceptedBuyerIds.includes(b.id));
      setAcceptedBuyerProfiles(acceptedProfiles);

      const potentialMatches = initialMatches.length > 0 
        ? initialMatches 
        : allBuyers.filter(b => b && b.industryInterest && b.industryInterest.toLowerCase().includes(activeSeller.businessType.toLowerCase()));
      
      const pendingBuyers = potentialMatches.filter(b => !acceptedBuyerIds.includes(b.id));
      setPendingReviewBuyers(pendingBuyers);
      setCurrentIndex(0);
    }
  }, [id, activeSeller, allBuyers, matches, initialMatches]);

  const handleChoice = (action) => {
    if (!activeSeller || !pendingReviewBuyers[currentIndex]) return;
    const buyerId = pendingReviewBuyers[currentIndex].id;
    if (action === 'accept') {
      onAcceptMatch(activeSeller.id, buyerId);
    }
    setCurrentIndex(prev => prev + 1);
  };
  
  if (!activeSeller) {
    return <div className="text-center p-8 bg-white rounded-lg shadow">Seller not found. Please create a seller profile first.</div>;
  }
  
  return (
    // --- THIS IS THE KEY LAYOUT CHANGE ---
    // A responsive grid container. On large screens (lg), it's 3 columns. On mobile, it's 1 column.
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
      
      {/* --- Main Content Area (takes up 2/3 of the space on large screens) --- */}
      <div className="lg:col-span-2 flex flex-col items-center">
        <h2 className="text-3xl font-bold text-dark mb-2">Buyers to Review</h2>
        <p className="text-gray-600 mb-8 text-center">Decide on new buyers for your business: <span className="font-bold text-primary">{activeSeller.businessName}</span></p>
        
        <div className="relative w-full max-w-sm h-96 flex items-center justify-center">
          <AnimatePresence>
              {pendingReviewBuyers.length > 0 && currentIndex < pendingReviewBuyers.length ? (
                  <BuyerCard
                      key={pendingReviewBuyers[currentIndex].id}
                      buyer={pendingReviewBuyers[currentIndex]}
                      onSwipeDirection={handleChoice}
                  />
              ) : (
                  <div className="text-center">
                    <p className="text-gray-500 text-lg">No new buyers to review right now.</p>
                  </div>
              )}
          </AnimatePresence>
        </div>

        {pendingReviewBuyers.length > 0 && currentIndex < pendingReviewBuyers.length && (
            <div className="flex space-x-8 mt-8">
                <button onClick={() => handleChoice('reject')} className="bg-white text-red-500 p-4 rounded-full shadow-lg hover:bg-red-50 transition duration-300"><FiX size={32} /></button>
                <button onClick={() => handleChoice('accept')} className="bg-white text-green-500 p-4 rounded-full shadow-lg hover:bg-green-50 transition duration-300"><FiCheck size={32} /></button>
            </div>
        )}
      </div>

      {/* --- Sidebar Area (takes up 1/3 of the space on large screens) --- */}
      <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-dark mb-4 flex items-center"><FiUserCheck className="mr-3 text-primary"/>Accepted Matches</h2>
        {acceptedBuyerProfiles.length > 0 ? (
          <div className="space-y-3">
            {acceptedBuyerProfiles.map(buyer => (
              <AcceptedBuyerItem key={buyer.id} buyer={buyer} />
            ))}
          </div>
        ) : (
          <div className="bg-light p-4 rounded-lg text-center">
            <p className="text-gray-500 text-sm">You haven't accepted any buyers yet. Approved buyers will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SellerDashboard;