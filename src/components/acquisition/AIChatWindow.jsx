// src/components/acquisition/AIChatWindow.jsx
import { motion } from 'framer-motion';
import { FiHelpCircle, FiSend } from 'react-icons/fi';

const AIChatWindow = ({ isOpen }) => {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      className="fixed bottom-28 right-8 w-96 bg-white rounded-2xl shadow-2xl z-40 flex flex-col h-[500px]"
    >
      {/* Header */}
      <div className="p-4 border-b bg-light rounded-t-2xl">
        <h3 className="font-bold text-lg flex items-center"><FiHelpCircle className="mr-2 text-primary"/> AI Deal Assistant</h3>
        <p className="text-sm text-gray-500">Ask anything about the uploaded documents.</p>
      </div>
      
      {/* Chat Body */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {/* Example AI Greeting */}
        <div className="flex">
          <div className="bg-gray-100 p-3 rounded-lg max-w-xs">
            <p className="text-sm">Hi! I'm your AI assistant. I've analyzed the deal documents. How can I help you de-risk this acquisition?</p>
          </div>
        </div>
        
        {/* Example User Question */}
        <div className="flex justify-end">
          <div className="bg-primary text-white p-3 rounded-lg max-w-xs">
            <p className="text-sm">What is the customer churn rate?</p>
          </div>
        </div>
      </div>
      
      {/* Input Area */}
      <div className="p-4 border-t">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Type your question..." 
            className="w-full pr-12 pl-4 py-3 border rounded-full bg-light focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary h-10 w-10 rounded-full text-white flex items-center justify-center">
            <FiSend />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default AIChatWindow;