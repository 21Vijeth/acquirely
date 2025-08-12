// src/pages/AcquisitionDashboard.jsx
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUsers, FiFileText, FiEdit, FiCheckSquare, FiShield, FiPaperclip, FiChevronRight } from 'react-icons/fi';

// Import all required child components
import AIChatBubble from '../components/acquisition/AIChatBubble';
import AIChatWindow from '../components/acquisition/AIChatWindow';
import DocumentChecklist from '../components/diligence/DocumentChecklist';
import AIReportModal from '../components/diligence/AIReportModal';
import DealChat from '../components/acquisition/DealChat';
import LOIWorkspace from '../components/acquisition/LOIWorkspace';
import DiligenceProgress from '../components/diligence/DiligenceProgress';
import IntroductionWorkspace from '../components/introduction/IntroductionWorkspace';
import ClosingWorkspace from '../components/acquisition/ClosingWorkspace';

// --- MOCK DATA ---
const MOCK_STAGES = [
  { name: "Introduction", icon: FiUsers, description: "Establish rapport and confirm mutual interest.", time: "1-2 Weeks" },
  { name: "Due Diligence", icon: FiFileText, description: "A thorough review of the business and its financials.", time: "3-4 Weeks" },
  { name: "Letter of Intent", icon: FiEdit, description: "Draft, negotiate, and sign the LOI to formalize deal terms.", time: "1 Week" },
  { name: "Closing", icon: FiCheckSquare, description: "Finalize agreements and transfer ownership.", time: "2-3 Weeks" }
];
const SELLER_DOCS_INITIAL = [
    { id: 's1', name: "Corporate Documents", description: "Articles of Incorporation, bylaws, etc.", status: 'Pending', isPremium: false },
    { id: 's2', name: "Financial Records", description: "P&L, balance sheets, cash flow (3 years).", status: 'Pending', isPremium: true },
];
const BUYER_DOCS_INITIAL = [
    { id: 'b1', name: "Proof of Funds & Financing", description: "Bank statements or letter from lender.", status: 'Pending', isPremium: false },
];

// --- MAIN COMPONENT ---
const AcquisitionDashboard = () => {
  const { id: dealId } = useParams();
  const [activeStage, setActiveStage] = useState(0);
  const [isAiChatOpen, setIsAiChatOpen] = useState(false);
  
  const [currentUserRole, setCurrentUserRole] = useState('buyer');
  const [ndaStatus, setNdaStatus] = useState({ buyerSigned: false, sellerSigned: false });
  const [meetingDetails, setMeetingDetails] = useState({ proposedBy: null, time: null, status: 'pending' });

  const [sellerDocs, setSellerDocs] = useState(SELLER_DOCS_INITIAL);
  const [buyerDocs, setBuyerDocs] = useState(BUYER_DOCS_INITIAL);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [activeReportDoc, setActiveReportDoc] = useState(null);
  
  const [dealMessages, setDealMessages] = useState([
      { sender: 'seller', text: 'Hi, thanks for your interest.' },
      { sender: 'buyer', text: 'Great, I will review the NDA.' },
  ]);

  // --- HANDLER FUNCTIONS ---
  const handleSignNda = () => setNdaStatus(prev => ({ ...prev, [`${currentUserRole}Signed`]: true }));
  const handleProposeMeeting = (time) => setMeetingDetails({ proposedBy: currentUserRole, time, status: 'proposed' });
  const handleMeetingResponse = (response) => {
    if (response === 'accept') setMeetingDetails(prev => ({ ...prev, status: 'confirmed' }));
    else setMeetingDetails({ proposedBy: null, time: null, status: 'pending' });
  };
  const handleUpload = (docId, fileName, responsibleParty) => {
    const updateDocs = (docs) => docs.map(d => d.id === docId ? {...d, status: 'Uploaded', fileName} : d);
    if (responsibleParty === 'seller') setSellerDocs(updateDocs); else setBuyerDocs(updateDocs);
    setTimeout(() => handleAiReview(docId, responsibleParty), 1000);
  };
  const handleAiReview = (docId, responsibleParty) => {
    const updateReviewStatus = (docs) => docs.map(d => d.id === docId ? {...d, status: 'AI Reviewing'} : d);
    if (responsibleParty === 'seller') setSellerDocs(updateReviewStatus); else setBuyerDocs(updateReviewStatus);
    setTimeout(() => {
        const finalStatus = Math.random() > 0.8 ? 'Flagged' : 'AI Verified';
        const updateFinalStatus = (docs) => docs.map(d => d.id === docId ? {...d, status: finalStatus, report: { flags: finalStatus === 'Flagged' ? 'Unusual expense spike in Q3 2023.' : null } } : d);
        if (responsibleParty === 'seller') setSellerDocs(updateFinalStatus); else setBuyerDocs(updateFinalStatus);
    }, 3000);
  };
  const handleShowReport = (docId) => {
    const doc = [...sellerDocs, ...buyerDocs].find(d => d.id === docId);
    // Add mock data for assets since they are not in the main state
    const mockAsset = {
        id: docId,
        name: `Asset Document #${docId}`,
        fileName: `asset_${docId}.zip`,
        report: { flags: Math.random() > 0.5 ? 'AI detected a potential file corruption issue.' : null }
    };
    setActiveReportDoc(doc || mockAsset);
    setIsReportModalOpen(true);
  };
  const handleSendDealMessage = (text) => {
    const newMessage = { sender: currentUserRole, text };
    setDealMessages(prev => [...prev, newMessage]);
    if (text.toLowerCase().startsWith('@ai')) {
        setTimeout(() => {
            const aiResponse = { sender: 'ai', text: "Sure, I can help. The key growth drivers are a 25% increase in enterprise subscriptions." };
            setDealMessages(prev => [...prev, aiResponse]);
        }, 2000);
    }
  };
  
  const buyerName = "Innovate Capital";
  const sellerName = "YourBiz"; 
  const overallProgress = 10;

  return (
    <div className="space-y-6">
      <div className="text-center p-2 bg-yellow-100 rounded-lg">
        <span className="text-sm text-yellow-800 mr-4">Simulation Control:</span>
        <button onClick={() => setCurrentUserRole(prev => prev === 'buyer' ? 'seller' : 'buyer')} className="font-bold bg-white px-4 py-1 rounded-full shadow-sm">
          Viewing as: <span className="capitalize text-primary">{currentUserRole}</span>
        </button>
      </div>
      <div className="bg-white p-4 rounded-lg shadow-md flex justify-between items-center">
        <div><h1 className="text-2xl font-extrabold text-dark">Deal Room: {buyerName} & {sellerName}</h1><p className="text-sm text-gray-500 flex items-center"><FiShield className="mr-2 text-green-600"/> End-to-End Encrypted & Confidential</p></div>
        <div className="text-right"><p className="font-bold text-lg">{overallProgress}% Complete</p><div className="w-48 bg-gray-200 rounded-full h-2.5 mt-1"><div className="bg-primary h-2.5 rounded-full" style={{ width: `${overallProgress}%` }}></div></div></div>
      </div>
      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row justify-between">
            {MOCK_STAGES.map((stage, index) => (<button key={stage.name} onClick={() => setActiveStage(index)} className={`flex-1 p-3 rounded-lg text-left transition-all duration-200 flex items-center border-b-4 ${ activeStage === index ? 'bg-blue-50 border-primary' : index < activeStage ? 'border-green-400' : 'border-transparent' }`}>
                <stage.icon className={`mr-3 ${activeStage === index ? 'text-primary' : index < activeStage ? 'text-green-600' : 'text-gray-400'}`} size={28} />
                <div><p className={`font-bold ${activeStage === index ? 'text-primary' : 'text-dark'}`}>{stage.name}</p><p className="text-xs text-gray-500">{stage.time}</p></div>
            </button>))}
        </div>
      </div>

      {/* --- DYNAMIC MAIN WORKSPACE --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className={`bg-white p-6 rounded-lg shadow-md ${activeStage !== 1 ? 'lg:col-span-2' : 'lg:col-span-1'}`}>
            <h3 className="text-xl font-bold mb-1">{MOCK_STAGES[activeStage].name}</h3>
            <p className="text-gray-600 text-sm mb-6">{MOCK_STAGES[activeStage].description}</p>
            <div className="border-t pt-6">
                {activeStage === 0 && (
                    <IntroductionWorkspace 
                        ndaStatus={ndaStatus} onSign={handleSignNda}
                        meetingDetails={meetingDetails} onPropose={handleProposeMeeting} onRespond={handleMeetingResponse}
                        currentUserRole={currentUserRole}
                    />
                )}
                {activeStage === 1 && (
                    <DiligenceProgress sellerDocs={sellerDocs} buyerDocs={buyerDocs} />
                )}
                {activeStage === 2 && ( <LOIWorkspace onLoiSigned={() => alert("LOI Signed!")}/> )}
                {activeStage === 3 && ( <ClosingWorkspace currentUserRole={currentUserRole} onShowReport={handleShowReport}/> )}
            </div>
        </div>

        {activeStage === 1 && (
            <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md">
                 <div className="space-y-6">
                    <DocumentChecklist title="Seller Documents" documents={sellerDocs} responsibleParty="seller" currentUserRole={currentUserRole} onUpload={handleUpload} onRunAnalysis={() => {}} onShowReport={handleShowReport} />
                    <div className="my-6 border-t"></div>
                    <DocumentChecklist title="Buyer Documents" documents={buyerDocs} responsibleParty="buyer" currentUserRole={currentUserRole} onUpload={handleUpload} onRunAnalysis={() => {}} onShowReport={handleShowReport} />
                </div>
            </div>
        )}

        <div className="lg:col-span-1 bg-white rounded-lg shadow-md flex flex-col">
            <div className="p-6 flex-1">
                <DealChat messages={dealMessages} onSendMessage={handleSendDealMessage} currentUserRole={currentUserRole} />
            </div>
        </div>
      </div>
      
      <AIReportModal isOpen={isReportModalOpen} onClose={() => setIsReportModalOpen(false)} doc={activeReportDoc} onUpgrade={() => alert('Navigating to Pro upgrade page!')} />
      <AnimatePresence><AIChatWindow isOpen={isAiChatOpen} /></AnimatePresence>
      <AIChatBubble onClick={() => setIsAiChatOpen(!isAiChatOpen)} isOpen={isAiChatOpen} />
    </div>
  );
};

export default AcquisitionDashboard;