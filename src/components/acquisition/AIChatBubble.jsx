// src/components/acquisition/AIChatBubble.jsx
import { motion } from 'framer-motion';
import { FiMessageSquare, FiX } from 'react-icons/fi';

const AIChatBubble = ({ onClick, isOpen }) => {
  return (
    <motion.button
      onClick={onClick}
      className="fixed bottom-8 right-8 h-16 w-16 bg-primary rounded-full text-white flex items-center justify-center shadow-2xl z-50"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      // Animate the icon change between message and close
      animate={isOpen ? "open" : "closed"}
    >
      <motion.div
        variants={{ open: { rotate: 180, opacity: 1 }, closed: { rotate: 0, opacity: 1 } }}
        transition={{ duration: 0.3 }}
      >
        {isOpen ? <FiX size={28} /> : <FiMessageSquare size={28} />}
      </motion.div>
    </motion.button>
  );
};

export default AIChatBubble;