import { useState } from "react";
import "./Dayy7.css"

let ProfileCard1 = ({ profiles }) => {
    // Track the current index (starts at 0 for the first profile)
    let [currentIndex, setCurrentIndex] = useState(0);

    let nextProfile = () => {
        // Increment index, or reset to 0 if it reaches the end
        setCurrentIndex((prevIndex) => (prevIndex + 1) % profiles.length);
    };

    // Get the specific profile data based on current index
    const activeProfile = profiles[currentIndex];

    return (
        <div style={{ border: "1px solid #ccc", padding: "20px", borderRadius: "10px" }}>
            <h2>Welcome {activeProfile.name}!</h2>
            <h4>Course: {activeProfile.course}</h4>
            <h4>Batch: {activeProfile.batch}</h4>
            <h4>Skills: {activeProfile.skills}</h4>
            
            <button onClick={nextProfile}>
                Switch to Next Profile
            </button>
            <p>Showing profile {currentIndex + 1} of {profiles.length}</p>
        </div>
    );
};

export default ProfileCard1;
