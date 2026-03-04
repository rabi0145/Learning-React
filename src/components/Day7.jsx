import { useState } from "react";
import "./Styles.css"

let ProfileCard = ({ profile1, profile2 }) => {
    let [SwitchProfile, setSwitchProfile] = useState(false);
    
    // Choose which profile to display based on the state
    let activeProfile = SwitchProfile ? profile2 : profile1;

    return (
        <div className="card">
            <h2>{SwitchProfile ? "Welcome Rabi Haina La!" : "Welcome Rabi!"}</h2>
            
            {/* Use the active profile's data */}
            <h4>Name: {activeProfile.name}</h4>
             <h4>Course: {activeProfile.course}</h4>
            <h4>Batch: {activeProfile.batch}</h4>
            <h4>Skills: {activeProfile.skills}</h4>
            
            <button onClick={() => setSwitchProfile(!SwitchProfile)}>
                {SwitchProfile ? "Switch to Rabi" : "Switch to Rabi Haina la"}
            </button>
        </div>
    );
};

export default ProfileCard;