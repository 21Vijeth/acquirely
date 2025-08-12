// src/components/introduction/Scheduler.jsx
import { FiCalendar, FiCheck, FiX } from 'react-icons/fi';

const Scheduler = ({ meeting, onPropose, onRespond, currentUserRole }) => {
  const { proposedBy, time, status } = meeting;
  
  const handleProposal = (e) => {
    e.preventDefault();
    const newTime = e.target.elements.datetime.value;
    if (newTime) onPropose(newTime);
  };

  if (status === 'confirmed') {
    return (
        <div className="bg-green-100 text-green-800 p-4 rounded-lg text-center">
            <p className="font-bold">✓ Call Confirmed</p>
            <p>{new Date(time).toLocaleString()}</p>
        </div>
    );
  }

  if (status === 'proposed') {
    // If the current user is the one who needs to respond
    if (currentUserRole !== proposedBy) {
        return (
            <div className="bg-yellow-100 p-4 rounded-lg">
                <p className="font-bold text-yellow-800 text-center">New Time Proposed!</p>
                <p className="text-center text-yellow-700 my-2">{new Date(time).toLocaleString()}</p>
                <div className="flex gap-4 justify-center mt-2">
                    <button onClick={() => onRespond('reject')} className="bg-red-500 text-white font-bold px-4 py-2 rounded-lg flex items-center"><FiX className="mr-1"/> Reject</button>
                    <button onClick={() => onRespond('accept')} className="bg-green-500 text-white font-bold px-4 py-2 rounded-lg flex items-center"><FiCheck className="mr-1"/> Accept</button>
                </div>
            </div>
        );
    }
    // If the current user is the one who proposed it
    return (
        <div className="bg-gray-100 p-4 rounded-lg text-center">
            <p className="font-bold text-gray-700">Waiting for Response</p>
            <p className="text-gray-600">{new Date(time).toLocaleString()}</p>
        </div>
    );
  }

  // Default view to propose a time
  return (
    <form onSubmit={handleProposal}>
        <h4 className="font-bold text-lg mb-3">Schedule Introductory Call</h4>
        <div className="flex gap-2">
            <input type="datetime-local" name="datetime" required className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"/>
            <button type="submit" className="bg-primary text-white font-bold px-4 py-2 rounded-lg flex items-center"><FiCalendar className="mr-2"/> Propose</button>
        </div>
    </form>
  );
};

export default Scheduler;