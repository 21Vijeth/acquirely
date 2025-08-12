import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// MODIFIED: Prop name changed for clarity
const BuyerCard = ({ buyer, onSwipeDirection }) => {
  // State to control the direction of the exit animation
  const [exitX, setExitX] = useState(0);

  const handleDragEnd = (event, info) => {
    // info.offset.x tells us how far the card was dragged horizontally
    if (info.offset.x > 50) {
      // Swiped right
      setExitX(500); // Set exit to fly off to the right
      onSwipeDirection('accept');
    } else if (info.offset.x < -50) {
      // Swiped left
      setExitX(-500); // Set exit to fly off to the left
      onSwipeDirection('reject');
    }
  };

  return (
    <motion.div
      // Add a unique key to ensure framer-motion animates each card individually
      key={buyer.id}
      className="absolute w-full h-full bg-white rounded-2xl shadow-xl p-6 flex flex-col justify-between cursor-grab"
      
      // Drag & Animation Properties
      drag="x"
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      onDragEnd={handleDragEnd}

      // Animation for when the card first appears
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      
      // Animation for when the card is swiped away
      exit={{
        x: exitX, // Use state to control exit direction
        opacity: 0,
        scale: 0.5,
        transition: { duration: 0.3 }
      }}
    >
      <div>
        <h3 className="text-2xl font-bold text-dark">{buyer.name}</h3>
        <p className="text-primary font-semibold">{buyer.industryInterest}</p>
      </div>
      <div className="space-y-2">
        <div>
          <p className="text-sm text-gray-500">Budget</p>
          <p className="font-bold text-dark">{buyer.budgetRange}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500">Timeline</p>
          <p className="font-bold text-dark">{buyer.timeline}</p>
        </div>
      </div>
      <Link 
        to={`/buyer/${buyer.id}`} 
        className="text-center text-primary font-bold hover:underline mt-4"
        // These prevent the drag gesture from accidentally clicking the link
        onPointerDown={(e) => e.stopPropagation()}
        onClick={(e) => e.stopPropagation()}
      >
        View Full Profile
      </Link>
    </motion.div>
  );
};

export default BuyerCard;