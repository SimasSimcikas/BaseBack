import React, { useState, useEffect } from "react";
import "../css/backpacks.css";
import Hiking from '../assets/backpacks/back1.png';
import Casual1 from '../assets/backpacks/casual1.png';
import Tactical1 from '../assets/backpacks/tactical1.png';
import CasualIntro from '../assets/backpacks/casual-intro.png';
import BackpackDetail from "./BackpackDetail";

function Backpacks() {
  const [selectedType, setSelectedType] = useState(null);

  const handleClose = () => setSelectedType(null);

  useEffect(() => {
    if (selectedType) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedType]);

  return (
    <div className="backpacks-main">
      <h1>Find the Perfect Pack for Your Next Mission</h1>

      <div className="backpacks-container">
        <div className="backpacks-intro">
          <h2>Backpacks built for the wild.</h2>
          <span>From everyday carry to rugged trails - find the backpack that fits your mission.</span>
        </div>

          <div className="backs-box">
            <div className="backs-div" onClick={() => setSelectedType("casual")}>
              <img src={Casual1} alt="Casual Backpack" className="hiking-photo" />
              <span>CASUAL</span>
            </div>
            <div className="backs-div" onClick={() => setSelectedType("hiking")}>
              <img src={Hiking} alt="Hiking Backpack" className="hiking-photo" />
              <span>HIKING</span>
            </div>
            <div className="backs-div" onClick={() => setSelectedType("tactical")}>
              <img src={Tactical1} alt="Tactical Backpack" className="hiking-photo" />
              <span>TACTICAL</span>
            </div>
          </div>

      </div>

      {selectedType && (
        <BackpackDetail type={selectedType} onClose={handleClose} />
      )}
    </div>
  );
}

export default Backpacks;

