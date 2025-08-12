// src/components/closing/ComplianceCheck.jsx
import { useState, useEffect } from 'react';
import { FiCheck, FiShield, FiLoader } from 'react-icons/fi';
import { motion } from 'framer-motion';

const MOCK_CHECKS = [
    { id: 1, name: "Final Tax Clearance Verified", status: 'pending' },
    { id: 2, name: "Business Licenses Transferred", status: 'pending' },
    { id: 3, name: "No Undisclosed Liens Found", status: 'pending' },
];

const ComplianceCheck = ({ onComplete, isComplete }) => {
    const [checks, setChecks] = useState(MOCK_CHECKS);
    const [isScanning, setIsScanning] = useState(false);

    useEffect(() => {
        if (isScanning) {
            // Simulate AI scanning each item with a delay
            checks.forEach((check, index) => {
                if (check.status === 'pending') {
                    setTimeout(() => {
                        setChecks(prev => prev.map(c => c.id === check.id ? {...c, status: 'complete'} : c));
                    }, (index + 1) * 1500);
                }
            });
        }
    }, [isScanning]);

    const allChecksComplete = checks.every(c => c.status === 'complete');
    
    return (
        <div>
            <h3 className="text-xl font-bold mb-4">Regulatory & Compliance</h3>
            <p className="text-sm text-gray-600 mb-4">Our system automatically verifies that all necessary legal and regulatory requirements are met before finalizing the deal.</p>
            <div className="space-y-2 p-4 border rounded-lg mb-6">
                {checks.map(check => (
                     <div key={check.id} className="flex items-center justify-between p-2">
                        <p className="font-semibold text-dark">{check.name}</p>
                        {check.status === 'pending' && <span className="text-xs font-semibold text-gray-500">Pending</span>}
                        {check.status === 'complete' && <FiCheck className="text-green-500"/>}
                    </div>
                ))}
            </div>
            
            {!isScanning && !allChecksComplete && <button onClick={() => setIsScanning(true)} className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-blue-600 flex items-center justify-center"><FiShield className="mr-2"/> Start AI Compliance Scan</button>}
            {isScanning && !allChecksComplete && <p className="font-semibold text-gray-600 flex items-center justify-center"><FiLoader className="animate-spin mr-2"/> AI Scan in Progress...</p>}
            
            {!isComplete && allChecksComplete && <button onClick={onComplete} className="w-full bg-primary text-white font-bold py-3 rounded-lg">Mark as Complete</button>}
            
            {isComplete && <motion.p initial={{opacity:0}} animate={{opacity:1}} className="font-bold text-green-600 flex items-center justify-center p-3 bg-green-50 rounded-lg"><FiCheck className="mr-2"/> Step Completed</motion.p>}
        </div>
    );
};

export default ComplianceCheck;