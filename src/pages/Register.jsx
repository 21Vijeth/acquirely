// src/pages/Register.jsx
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Register = () => {
  return (
    <motion.div
      className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h2 className="text-3xl font-bold text-dark mb-6 text-center">Create Your Account</h2>
      <form className="space-y-4">
        <div>
          <label className="block text-gray-700 font-bold mb-2" htmlFor="name">Full Name</label>
          <input className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" type="text" id="name" name="name" />
        </div>
        <div>
          <label className="block text-gray-700 font-bold mb-2" htmlFor="email">Email Address</label>
          <input className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" type="email" id="email" name="email" />
        </div>
        <div>
          <label className="block text-gray-700 font-bold mb-2" htmlFor="password">Password</label>
          <input className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" type="password" id="password" name="password" />
        </div>
        <div className="pt-4">
            <Link to="/login" className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-blue-600 transition duration-300 flex items-center justify-center">
                Next: Login
            </Link>
        </div>
      </form>
    </motion.div>
  );
};

export default Register;