import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const sectionVariants = {
  initial: { opacity: 0, height: 0, y: -20 },
  animate: { 
    opacity: 1, 
    height: 'auto', 
    y: 0,
    transition: {
        height: { duration: 0.4, ease: "easeInOut" },
        opacity: { duration: 0.3, ease: "linear", delay: 0.15 }
    }
  },
  exit: { 
    opacity: 0, 
    height: 0,
    y: -20,
    transition: {
        height: { duration: 0.4, ease: "easeInOut" },
        opacity: { duration: 0.2, ease: "linear" }
    }
  },
};

const Onboarding = ({ onUserCreate }) => {
  const navigate = useNavigate();
  const [role, setRole] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    industryInterest: '',
    budgetRange: '',
    timeline: '',
    businessType: '',
    reasonForSelling: '',
    revenueRange: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRoleChange = (e) => {
    setRole(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // --- THIS IS THE CRITICAL FIX ---
    let newUser; // Declare a variable to hold the returned user object

    if (role === 'buyer') {
      const { name, email, industryInterest, budgetRange, timeline } = formData;
      // Capture the returned user object from the onUserCreate function
      newUser = onUserCreate({ name, email, industryInterest, budgetRange, timeline }, 'buyer');
      alert("Success! Your buyer profile was created.");
      // Use the ID from the captured object to build the correct URL
      navigate(`/buyer-dashboard/${newUser.id}`);

    } else if (role === 'seller') {
      const { name, email, businessType, revenueRange, reasonForSelling } = formData;
      // Capture the returned user object here as well
      newUser = onUserCreate({ businessName: name, email, businessType, revenueRange, reasonForSelling }, 'seller');
      alert("Success! Your business profile was created.");
      // Use the ID from the captured object to build the correct URL
      navigate(`/seller-dashboard/${newUser.id}`);
    }
  };

  return (
    <motion.div 
      className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-3xl font-bold text-dark mb-6 text-center">Create Your Profile</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* All the form JSX below is correct and does not need to be changed */}
        <div>
          <label className="block text-gray-700 font-bold mb-2" htmlFor="name">Full Name or Company Name</label>
          <input className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" type="text" id="name" name="name" onChange={handleInputChange} required />
        </div>
        <div>
          <label className="block text-gray-700 font-bold mb-2" htmlFor="email">Email Address</label>
          <input className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" type="email" id="email" name="email" onChange={handleInputChange} required />
        </div>
        <div>
          <label className="block text-gray-700 font-bold mb-2" htmlFor="role">I am a...</label>
          <select className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" id="role" name="role" value={role} onChange={handleRoleChange} required>
            <option value="">-- Select Your Role --</option>
            <option value="buyer">Buyer</option>
            <option value="seller">Seller</option>
          </select>
        </div>

        <AnimatePresence>
          {role && (
            <motion.div
              key={role}
              variants={sectionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="overflow-hidden"
            >
              <div className="border-t-2 border-gray-100 pt-6 mt-6 space-y-4">
                {role === 'buyer' && (
                  <>
                    <h3 className="font-bold text-xl text-dark">Your Acquisition Criteria</h3>
                     <div>
                        <label className="block text-gray-700 font-bold mb-2" htmlFor="industryInterest">What industries are you interested in?</label>
                        <input className="w-full px-3 py-2 border rounded-lg" type="text" name="industryInterest" placeholder="e.g., SaaS, HealthTech, E-commerce" onChange={handleInputChange} required />
                    </div>
                     <div>
                        <label className="block text-gray-700 font-bold mb-2" htmlFor="budgetRange">What is your budget range?</label>
                        <select className="w-full px-3 py-2 border rounded-lg" name="budgetRange" onChange={handleInputChange} required>
                            <option value="">Select a range</option>
                            <option value="$100K - $500K">$100K - $500K</option>
                            <option value="$500K - $2M">$500K - $2M</option>
                            <option value="$2M - $10M">$2M - $10M</option>
                            <option value="$10M+">$10M+</option>
                        </select>
                    </div>
                     <div>
                        <label className="block text-gray-700 font-bold mb-2" htmlFor="timeline">What is your timeline to acquire?</label>
                         <select className="w-full px-3 py-2 border rounded-lg" name="timeline" onChange={handleInputChange} required>
                            <option value="">Select a timeline</option>
                            <option value="Looking to acquire in 3 months">Within 3 months</option>
                            <option value="Within 6 months">Within 6 months</option>
                            <option value="Within 1 year">Within 1 year</option>
                        </select>
                    </div>
                  </>
                )}

                {role === 'seller' && (
                  <>
                    <h3 className="font-bold text-xl text-dark">Your Business Details</h3>
                     <div>
                        <label className="block text-gray-700 font-bold mb-2" htmlFor="businessType">What type of business are you selling?</label>
                        <input className="w-full px-3 py-2 border rounded-lg" type="text" name="businessType" placeholder="e.g., SaaS, E-commerce, Restaurant" onChange={handleInputChange} required />
                    </div>
                     <div>
                        <label className="block text-gray-700 font-bold mb-2" htmlFor="revenueRange">Annual Revenue Range</label>
                        <select className="w-full px-3 py-2 border rounded-lg" name="revenueRange" onChange={handleInputChange} required>
                            <option value="">Select a range</option>
                            <option value="$100K-$500K">$100K - $500K</option>
                            <option value="$500K-$2M">$500K - $2M</option>
                            <option value="$2M+">$2M+</option>
                        </select>
                    </div>
                     <div>
                        <label className="block text-gray-700 font-bold mb-2" htmlFor="reasonForSelling">Why are you selling?</label>
                        <input className="w-full px-3 py-2 border rounded-lg" type="text" name="reasonForSelling" placeholder="e.g., Retiring, New venture" onChange={handleInputChange} required />
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {role && (
          <button type="submit" className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-600 transition duration-300 mt-4">
            Complete Profile
          </button>
        )}
      </form>
    </motion.div>
  );
};

export default Onboarding;