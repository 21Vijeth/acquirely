// src/components/acquisition/ClosingWorkspace.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiFileText, FiDollarSign, FiShare2, FiShield, FiThumbsUp, FiCheck, FiZap, FiDownload, FiAward } from 'react-icons/fi';
import FinalContractViewer from '../closing/FinalContractViewer';
import EscrowPayment from '../closing/EscrowPayment';
import AssetTransfer from '../closing/AssetTransfer';
import ComplianceCheck from '../closing/ComplianceCheck';
import PostClosingHandover from '../closing/PostClosingHandover';

const DealCompleteModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;
    return (
         <AnimatePresence>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white rounded-2xl shadow-2xl w-full max-w-md text-center p-8">
                    <FiAward size={48} className="mx-auto text-primary mb-4"/>
                    <h2 className="text-3xl font-bold text-dark">Deal Complete!</h2>
                    <p className="text-gray-600 mt-2 mb-6">Congratulations! The escrow funds have been released. All verified assets are now available for download.</p>
                    <button onClick={onClose} className="w-full bg-green-600 text-white font-bold py-3 rounded-lg flex items-center justify-center hover:bg-green-700">
                        <FiDownload className="mr-2"/> Go to Final Documents
                    </button>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

const CLOSING_STEPS = [
  { name: "Final Contract Review", icon: FiFileText },
  { name: "Payment & Escrow", icon: FiDollarSign },
  { name: "Asset & Data Transfer", icon: FiShare2 },
  { name: "Regulatory & Compliance", icon: FiShield },
  { name: "Post-Closing Handover", icon: FiThumbsUp },
];

const ClosingWorkspace = ({ currentUserRole, onShowReport }) => {
    const [activeStep, setActiveStep] = useState(0);
    const [completedSteps, setCompletedSteps] = useState([false, false, false, false, false]);
    const [escrowStatus, setEscrowStatus] = useState('deposited');
    const [showCompletionModal, setShowCompletionModal] = useState(false);
    
    const readinessScore = Math.round((completedSteps.filter(Boolean).length / CLOSING_STEPS.length) * 100);

    useEffect(() => {
        const allStepsComplete = completedSteps.every(step => step === true);
        if (allStepsComplete && escrowStatus !== 'released') {
            setTimeout(() => {
                setEscrowStatus('released');
                setShowCompletionModal(true);
            }, 2000);
        }
    }, [completedSteps, escrowStatus]);

    const handleStepComplete = (index) => {
        const newCompletedSteps = [...completedSteps];
        newCompletedSteps[index] = true;
        setCompletedSteps(newCompletedSteps);
        if (index < CLOSING_STEPS.length - 1) {
            setActiveStep(index + 1);
        }
    };

    const renderStepContent = (stepIndex) => {
        const isComplete = completedSteps[stepIndex];
        const onComplete = () => handleStepComplete(stepIndex);
        const isDealDone = completedSteps.every(Boolean) && escrowStatus === 'released';

        switch (stepIndex) {
            case 0: return <FinalContractViewer isComplete={isComplete} onComplete={onComplete} />;
            case 1: return <EscrowPayment status={escrowStatus} isComplete={isComplete} onComplete={onComplete} currentUserRole={currentUserRole}/>;
            case 2: return <AssetTransfer isComplete={isComplete} onComplete={onComplete} currentUserRole={currentUserRole} isDealDone={isDealDone} onShowReport={onShowReport} />;
            case 3: return <ComplianceCheck isComplete={isComplete} onComplete={onComplete} />;
            case 4: return <PostClosingHandover isComplete={isComplete} onComplete={onComplete} />;
            default: return null;
        }
    };

    return (
        <div className="space-y-6">
            <DealCompleteModal isOpen={showCompletionModal} onClose={() => setShowCompletionModal(false)} />
            <div className="bg-light p-4 rounded-lg">
                <div className="flex justify-between items-center mb-1"><h4 className="font-bold text-lg flex items-center"><FiZap className="mr-2 text-primary"/> AI Closing Readiness Score</h4><span className="font-bold text-xl text-primary">{readinessScore}%</span></div>
                <div className="w-full bg-gray-200 rounded-full h-2.5"><div className="bg-primary h-2.5 rounded-full" style={{ width: `${readinessScore}%` }}></div></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-1">
                    <div className="space-y-2">
                        {CLOSING_STEPS.map((step, index) => (
                            <button key={step.name} onClick={() => setActiveStep(index)} className={`w-full flex items-center p-3 rounded-lg text-left transition-all ${ activeStep === index ? 'bg-primary text-white shadow' : completedSteps[index] ? 'bg-green-100 text-green-800' : 'bg-white hover:bg-light' }`}>
                                {completedSteps[index] ? <FiCheck className="mr-3 shrink-0"/> : <step.icon className="mr-3 shrink-0"/>}
                                <span className="font-semibold text-sm">{step.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
                <div className="md:col-span-3 bg-white p-6 rounded-lg shadow-inner border min-h-[400px]">
                    <AnimatePresence mode="wait"><motion.div key={activeStep} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>{renderStepContent(activeStep)}</motion.div></AnimatePresence>
                </div>
            </div>
            <div className="bg-primary/10 p-4 rounded-lg flex items-center gap-4">
                 <FiZap className="h-8 w-8 text-primary"/>
                 <div><h5 className="font-bold text-dark">Need help navigating the final steps?</h5><p className="text-sm text-gray-600">Upgrade to a Closing Concierge for dedicated support.</p></div>
                <button className="ml-auto bg-primary text-white font-bold py-2 px-4 rounded-lg shrink-0 hover:bg-blue-600">Learn More</button>
            </div>
        </div>
    );
};

export default ClosingWorkspace;