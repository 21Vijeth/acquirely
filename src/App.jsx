import { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import useLocalStorageState from './hooks/useLocalStorageState';

// Import all pages and components
import Header from './components/Header';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import SellerDashboard from './pages/SellerDashboard';
import BuyerDashboard from './pages/BuyerDashboard';
import BuyerProfile from './pages/BuyerProfile';
import SellerProfile from './pages/SellerProfile'; // <-- IMPORT THE NEW PAGE
import AcquisitionDashboard from './pages/AcquisitionDashboard';

// Import initial data
import initialBuyers from './data/buyers.json';
import initialSellers from './data/sellers.json';

function App() {
  const [buyers, setBuyers] = useLocalStorageState('buyers', initialBuyers);
  const [sellers, setSellers] = useLocalStorageState('sellers', initialSellers);
  const [matches, setMatches] = useLocalStorageState('matches', []);
  const [matchedBuyers, setMatchedBuyers] = useState([]);

  const findMatchesForSeller = (seller) => {
    if (!seller || !seller.businessType) return;
    const sellerBusinessType = seller.businessType.toLowerCase();
    const currentBuyers = JSON.parse(localStorage.getItem('buyers')) || [];
    const matches = currentBuyers.filter(b => b && b.industryInterest && b.industryInterest.toLowerCase().includes(sellerBusinessType));
    setMatchedBuyers(matches);
  };

  const handleAcceptMatch = (sellerId, buyerId) => {
    const newMatch = { sellerId, buyerId };
    if (!matches.some(m => m.sellerId === sellerId && m.buyerId === buyerId)) {
      setMatches(prev => [...prev, newMatch]);
      alert(`Match Created & Saved! The buyer will now see this on their dashboard.`);
    }
  };

  const handleNewUser = (userData, role) => {
    const userWithRole = { ...userData, id: Date.now(), role };
    if (role === 'buyer') {
      setBuyers(prev => [...prev, userWithRole]);
    } else if (role === 'seller') {
      setSellers(prev => [...prev, userWithRole]);
      findMatchesForSeller(userWithRole);
    }
    return userWithRole;
  };

  return (
    <Router>
      <div className="bg-light min-h-screen font-sans">
        <Header />
        <main className="container mx-auto p-4 md:p-8">
          <div className="text-center mb-4">
            <button
              onClick={() => { localStorage.clear(); window.location.href = '/'; alert('Demo has been reset!'); }}
              className="bg-red-500 text-white text-xs font-bold py-1 px-3 rounded-full hover:bg-red-600"
            >
              Reset Demo Data
            </button>
          </div>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/onboarding" element={<Onboarding onUserCreate={handleNewUser} />} />
            <Route path="/seller-dashboard/:id" element={<SellerDashboard allSellers={sellers} allBuyers={buyers} matches={matches} onAcceptMatch={handleAcceptMatch} initialMatches={matchedBuyers} />} />
            <Route path="/buyer-dashboard/:id" element={<BuyerDashboard allSellers={sellers} matches={matches} />} />
            <Route path="/buyer/:id" element={<BuyerProfile />} />
            
            {/* --- THIS IS THE NEW ROUTE --- */}
            <Route path="/seller/:id" element={<SellerProfile />} />

            <Route path="/deal/:id" element={<AcquisitionDashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;