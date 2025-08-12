// src/components/closing/EscrowPayment.jsx
import { FiCheck, FiLoader } from 'react-icons/fi';
import { motion } from 'framer-motion';

// This component is now "dumb" and only displays the status passed in via props.
const EscrowPayment = ({ status, onComplete, isComplete }) => {
    const progressWidth = status === 'deposited' ? '50%' : status === 'released' ? '100%' : '0%';
    const depositedComplete = status === 'deposited' || status === 'released';
    const releasedComplete = status === 'released';
    
    return (
        <div>
            <h3 className="text-xl font-bold mb-4">Secure Escrow Payment</h3>
            <div className="p-4 border rounded-lg">
                <p className="text-center text-sm text-gray-500 mb-6">Funds are held securely by AcquireFlow until all other closing steps are complete.</p>
                
                <div className="flex justify-between items-center relative w-full max-w-xs mx-auto">
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2"></div>
                    <div className="absolute top-1/2 left-0 h-1 bg-green-500 -translate-y-1/2 transition-all duration-500" style={{width: progressWidth}}></div>
                    
                    <div className="relative text-center">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center text-white mx-auto transition-colors ${depositedComplete ? 'bg-green-500' : 'bg-gray-300'}`}><FiCheck/></div>
                        <p className="text-xs mt-1 font-semibold">Deposited</p>
                    </div>
                    <div className="relative text-center">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center text-white mx-auto transition-colors ${releasedComplete ? 'bg-green-500' : 'bg-gray-300'}`}><FiCheck/></div>
                        <p className="text-xs mt-1 font-semibold">Released</p>
                    </div>
                </div>
            </div>
            <div className="mt-6 text-center min-h-[48px]">
                {status === 'released' && (
                    <motion.p initial={{opacity:0}} animate={{opacity:1}} className="font-bold text-green-600">✓ Funds have been released by the system.</motion.p>
                )}
                 {status === 'deposited' && !isComplete && (
                     <button onClick={onComplete} className="bg-primary text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-600">Mark as Complete</button>
                 )}
                 {isComplete && status !== 'released' && (
                     <p className="font-semibold text-gray-600 flex items-center justify-center"><FiLoader className="animate-spin mr-2"/> Awaiting final steps...</p>
                 )}
            </div>
            <p className="text-center text-xs text-gray-400 mt-4">A 2% service fee is applied upon release of funds.</p>
        </div>
    );
};

export default EscrowPayment;