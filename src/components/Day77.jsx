import { useState } from "react";
import "./Day77.css";

let ProfileCard3 = ({ name, course, batch, skills }) => {
  const [showSkills, setShowSkills] = useState(false);
  return (
    <div className="cardd">
      {/* <img src={image} alt={name}className="profile-img" /> */}

      <h2>{name}</h2>
      <p>Batch: {batch} </p>
      <p>{course}</p>

      {showSkills && <p className="bio">{skills}</p>}
      <button onClick={() => setShowSkills(!showSkills)}>
        {showSkills ? "Hide Skills" : "Show Skills"}
      </button>
    </div>
  );
};

export default ProfileCard3;
