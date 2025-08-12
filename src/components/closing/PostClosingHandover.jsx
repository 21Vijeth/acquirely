// src/components/closing/PostClosingHandover.jsx
import { FiCheck, FiThumbsUp, FiStar } from 'react-icons/fi';
import { motion } from 'framer-motion';

const PostClosingHandover = ({ onComplete, isComplete }) => {
    return (
        <div>
            <h3 className="text-xl font-bold mb-4">Post-Closing Handover</h3>
            <p className="text-sm text-gray-600 mb-6">Complete the final steps to officially close the deal. Funds will be released automatically by the system upon completion.</p>
            
            <div className="space-y-4 mb-6">
                <div className="p-4 border rounded-lg">
                    <h5 className="font-bold mb-2">Schedule Handover Call</h5>
                    <p className="text-xs text-gray-500 mb-2">Book a time for the final operational handover and training.</p>
                    <input type="datetime-local" className="w-full px-3 py-2 border rounded-lg"/>
                </div>
                 <div className="p-4 border rounded-lg">
                    <h5 className="font-bold mb-2">Leave a Review</h5>
                    <p className="text-xs text-gray-500 mb-2">Your feedback helps improve the platform for everyone.</p>
                    <div className="flex items-center justify-center gap-2 text-gray-300">
                        <FiStar className="h-8 w-8 hover:text-yellow-400 cursor-pointer"/>
                        <FiStar className="h-8 w-8 hover:text-yellow-400 cursor-pointer"/>
                        <FiStar className="h-8 w-8 hover:text-yellow-400 cursor-pointer"/>
                        <FiStar className="h-8 w-8 hover:text-yellow-400 cursor-pointer"/>
                        <FiStar className="h-8 w-8 hover:text-yellow-400 cursor-pointer"/>
                    </div>
                </div>
            </div>

            {!isComplete ? (
                <button onClick={onComplete} className="w-full bg-secondary text-white font-bold py-3 rounded-lg flex items-center justify-center hover:bg-teal-500">
                    <FiThumbsUp className="mr-2"/> Finalize & Complete Deal
                </button>
            ) : (
                <motion.p initial={{opacity:0}} animate={{opacity:1}} className="font-bold text-green-600 flex items-center justify-center p-3 bg-green-50 rounded-lg"><FiCheck className="mr-2"/> Deal Complete!</motion.p>
            )}
        </div>
    );
};

export default PostClosingHandover;