// src/components/Header.jsx
import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';

const Header = () => {
  return (
    <header className="bg-white shadow-sm">
      {/* Use the same responsive padding as the main app */}
      <nav className="mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link to="/">
          <img src={logo} alt="AcquireFlow Logo" className="h-7" />
        </Link>
        <div className="flex items-center space-x-4">
          <Link to="/register" className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-300">
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;