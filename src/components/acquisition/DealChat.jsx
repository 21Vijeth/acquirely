// src/components/acquisition/DealChat.jsx
import { FiSend, FiZap } from 'react-icons/fi';
import { motion } from 'framer-motion';

const DealChat = ({ messages, onSendMessage, currentUserRole }) => {
    const handleSend = (e) => {
        e.preventDefault();
        const input = e.target.elements.message;
        if (input.value) {
            onSendMessage(input.value);
            input.value = '';
        }
    };

    return (
        <div className="h-[600px] flex flex-col">
            {/* Chat Header */}
            <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-lg">Deal Conversation</h4>
                <div className="text-xs text-gray-400">Try mentioning <span className="font-semibold text-primary">@ai</span> for help!</div>
            </div>

            {/* Message Log */}
            <div className="flex-1 p-4 space-y-4 overflow-y-auto rounded-lg bg-light">
                {messages.map((msg, i) => (
                    <motion.div 
                        key={i} 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex flex-col ${msg.sender === currentUserRole ? 'items-end' : 'items-start'}`}
                    >
                        <div className={`p-3 rounded-lg max-w-lg text-sm shadow-sm ${
                            msg.sender === currentUserRole ? 'bg-primary text-white' 
                            : msg.sender === 'ai' ? 'bg-gradient-to-r from-blue-50 to-purple-50'
                            : 'bg-white'
                        }`}>
                            {msg.sender === 'ai' && <p className="font-bold text-primary flex items-center mb-1"><FiZap className="mr-1"/> AI Assistant</p>}
                            <p>{msg.text}</p>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">{msg.sender === 'ai' ? '' : `Sent by ${msg.sender}`}</p>
                    </motion.div>
                ))}
                {/* Simulated Read Receipt */}
                <p className="text-xs text-right text-gray-500 pr-2">Seen by Seller</p>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSend} className="flex gap-2 mt-4">
                <input type="text" name="message" placeholder="Type your message or @ai for help..." className="flex-1 px-4 py-3 border rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-primary"/>
                <button type="submit" className="bg-primary text-white h-12 w-12 rounded-full flex items-center justify-center shrink-0 hover:bg-blue-600 transition-transform hover:scale-105">
                    <FiSend/>
                </button>
            </form>
        </div>
    );
};

export default DealChat;