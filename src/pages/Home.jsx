// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiShield, FiZap, FiMessageSquare } from 'react-icons/fi';

const FeatureCard = ({ icon, title, text }) => {
    const Icon = icon;
    return (
        <motion.div 
            className="bg-white p-6 rounded-lg shadow-md border"
            whileHover={{ y: -5, boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)"}}
        >
            <Icon className="h-10 w-10 text-primary mb-4"/>
            <h3 className="text-xl font-bold text-dark mb-2">{title}</h3>
            <p className="text-gray-600">{text}</p>
        </motion.div>
    );
};

const Home = () => {
  return (
    <div className="space-y-24">
      {/* --- Hero Section --- */}
      <div className="text-center py-20">
        <motion.h1 
          className="text-5xl font-extrabold text-dark mb-4"
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        >
          The Modern Way to Buy and Sell Businesses
        </motion.h1>
        <motion.p 
          className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
        >
          AcquireFlow connects serious buyers with motivated sellers in a streamlined, transparent, and AI-powered marketplace. Close deals faster, with more confidence.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Link to="/register" className="bg-secondary text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-teal-500 transition duration-300 inline-flex items-center">
            Find Your Match <FiArrowRight className="ml-2"/>
          </Link>
        </motion.div>
      </div>

      {/* --- How It Works Section --- */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-dark">How It Works</h2>
        <p className="text-gray-500 mt-2 mb-8">A simple, seller-first approach to acquisitions.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">1.</div>
                <h3 className="text-xl font-semibold mb-2">Create Your Profile</h3>
                <p>Buyers define their ideal acquisition. Sellers list their business. Our platform keeps your data private and secure.</p>
            </div>
            <div className="p-6">
                 <div className="text-4xl font-bold text-primary mb-2">2.</div>
                <h3 className="text-xl font-semibold mb-2">Sellers Initiate Contact</h3>
                <p>We flip the traditional model. Verified sellers review anonymous buyer profiles and initiate contact, ensuring higher quality matches.</p>
            </div>
            <div className="p-6">
                 <div className="text-4xl font-bold text-primary mb-2">3.</div>
                <h3 className="text-xl font-semibold mb-2">Close Seamlessly</h3>
                <p>Once a match is made, our Deal Room guides you through due diligence, LOI, and closing with AI-powered tools.</p>
            </div>
        </div>
      </div>
      
      {/* --- Features Section --- */}
       <div className="text-left">
        <h2 className="text-3xl font-bold text-dark text-center">A Toolbox for Success</h2>
        <p className="text-gray-500 mt-2 mb-12 text-center">Everything you need, from first look to final handshake.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard icon={FiZap} title="AI-Powered Diligence" text="Our AI analyzes financial documents, flags risks, and summarizes key data points, saving you hundreds of hours."/>
            <FeatureCard icon={FiShield} title="Secure & Structured" text="A guided workflow for every stage, from NDA to Closing, ensures no step is missed. All in a secure, encrypted environment."/>
            <FeatureCard icon={FiMessageSquare} title="Unified Communication" text="No more messy email chains. Our integrated Deal Room keeps all conversations, documents, and tasks in one place."/>
        </div>
       </div>
    </div>
  );
};

export default Home;