// src/components/introduction/IntroductionWorkspace.jsx
import NDAViewer from './NDAViewer';
import Scheduler from './Scheduler';

const IntroductionWorkspace = (props) => {
  return (
    <div className="space-y-8">
      <NDAViewer 
        ndaStatus={props.ndaStatus} 
        onSign={props.onSign} 
        currentUserRole={props.currentUserRole} 
      />
      <Scheduler 
        meeting={props.meetingDetails} 
        onPropose={props.onPropose} 
        onRespond={props.onRespond} 
        currentUserRole={props.currentUserRole} 
      />
    </div>
  );
};

export default IntroductionWorkspace;