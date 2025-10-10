import React from "react";
import '../css/daycrate.css';
import Food from '../assets/daycrate/food.png';
import Light from '../assets/daycrate/light.png';
import Aidkit from '../assets/daycrate/aidkit.png';
import Tools from '../assets/daycrate/tools.png';
import Water from '../assets/daycrate/water.png';
import Comms from '../assets/daycrate/comms.png';
import DayCreate from '../assets/daycrate.png';

function DayCrate() {
    const categories = [
        { name: "Food", image: Food },
        { name: "Water", image: Water },
        { name: "Light", image: Light },
        { name: "Comms", image: Comms },
        { name: "First Aid", image: Aidkit },
        { name: "Tools", image: Tools },
    ];

    return (
        <div className="crate-main">
            <div className="crate-intro">
                <h1>72H Survival Crate</h1>    
            </div>

            <div className="crate-container">
                <div className="crate-inside">
                    {categories.map((item, index) => (
                        <div className="crate-boxes" key={index}>
                            <img src={item.image} alt={item.name} />
                            <p>{item.name}</p>
                        </div>
                    ))}
                </div>
                <div className="crate-box">
                    <img src={DayCreate} alt="72H-Crate" />
                </div>
            </div>

            <div className="crate-details">
                <div>
                    <h2>Food</h2>
                    <ul>
                        <li>3 freeze-dried meals (1/day)</li>
                        <li>6–9 energy bars</li>
                        <li>3x long shelf-life food packs (e.g. MRE)</li>
                    </ul>
                </div>
                <div>
                    <h2>Water</h2>
                    <ul>
                        <li>9–12 × 125 ml water packs (~3L)</li>
                        <li>Water purification tablets</li>
                    </ul>
                </div>
                <div>
                    <h2>Light</h2>
                    <ul>
                        <li>Mini LED flashlight</li>
                        <li>Spare sealed batteries</li>
                        <li>Hand-crank flashlight (manual)</li>
                    </ul>
                </div>
                <div>
                    <h2>Comms</h2>
                    <ul>
                        <li>Mini radio with hand generator</li>
                        <li>Whistle for signaling</li>
                    </ul>
                </div>
                <div>
                    <h2>First Aid</h2>
                    <ul>
                        <li>Plasters, antiseptic, gauze</li>
                        <li>Painkillers, antihistamines</li>
                        <li>Nitrile gloves (2 pairs)</li>
                    </ul>
                </div>
                <div>
                    <h2>Tools</h2>
                    <ul>
                        <li>Multi-tool (knife, opener, scissors)</li>
                        <li>Thermal blanket (compact)</li>
                        <li>Paracord segment</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default DayCrate;