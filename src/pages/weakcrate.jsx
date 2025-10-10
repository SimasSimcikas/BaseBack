import React from "react";
import '../css/weekcrate.css';
import FoodImg from '../assets/weekcrate/foodweek.png';
import WaterImg from '../assets/weekcrate/waterweek.png';
import LightImg from '../assets/weekcrate/lightweek.png';
import CommsImg from '../assets/weekcrate/commsweek.png';
import FirstAidImg from '../assets/weekcrate/aidweek.png';
import ToolsImg from '../assets/weekcrate/toolsweek.png';
import HygieneImg from '../assets/weekcrate/hygweek.png';
import DayCreate from '../assets/daycrate.png';

const categoryImages = {
    Food: FoodImg,
    Water: WaterImg,
    Light: LightImg,
    Comms: CommsImg,
    FirstAid: FirstAidImg,
    Tools: ToolsImg,
    Hygiene: HygieneImg,
};

function ExtendedCrate() {
    const categories = ["Food", "Water", "Light", "Comms", "FirstAid", "Tools", "Hygiene"];

    return (
        <div className="crate-main extended">
            <hr className="crate-separator" />
            <div className="crate-intro">
                <h1>7D Extended Survival Crate</h1>
            </div>

            <div className="crate-container">
                <div className="crate-inside">
                    {categories.map((name, index) => (
                        <div className={`crate-boxes ${index === 6 ? 'full-row' : ''}`} key={index}>
                            <img src={categoryImages[name]} alt={name} />
                            <p>{name}</p>
                        </div>
                    ))}
                </div>
                <div className="crate-box">
                    <img src={DayCreate} alt="7D-Crate" />
                </div>
            </div>

            <div className="crate-details">
                <div>
                    <h2>Food</h2>
                    <ul>
                        <li>Freeze-dried meals (7×1/day)</li>
                        <li>Energy bars (14–21)</li>
                        <li>MRE long shelf-life packs (7)</li>
                    </ul>
                </div>
                <div>
                    <h2>Water</h2>
                    <ul>
                        <li>30–40 × 125 ml water packs (~10–15 L)</li>
                        <li>Mini water filter (LifeStraw/Sawyer Mini)</li>
                        <li>Water tablets (10–20 L extra)</li>
                        <li>Collapsible container (5–10 L)</li>
                    </ul>
                </div>
                <div>
                    <h2>Light</h2>
                    <ul>
                        <li>High power LED flashlight</li>
                        <li>Spare sealed batteries</li>
                        <li>Solar panel or mini hand-crank flashlight</li>
                    </ul>
                </div>
                <div>
                    <h2>Comms</h2>
                    <ul>
                        <li>Radio (hand & solar powered)</li>
                        <li>Whistle</li>
                        <li>Mini compass</li>
                    </ul>
                </div>
                <div>
                    <h2>First Aid</h2>
                    <ul>
                        <li>Plasters, antiseptic, gauze</li>
                        <li>Painkillers, antihistamines</li>
                        <li>Burn cream, trauma bandage</li>
                        <li>Nitrile gloves (4 pairs)</li>
                        <li>Emergency first aid guide</li>
                    </ul>
                </div>
                <div>
                    <h2>Tools</h2>
                    <ul>
                        <li>Multi-tool (enhanced set)</li>
                        <li>Rope (10m paracord)</li>
                        <li>Duct tape</li>
                        <li>Folding saw or shovel</li>
                        <li>Thermal blanket (2)</li>
                        <li>Mini stove + heating packs</li>
                    </ul>
                </div>
                <div className="full-row">
                    <h2>Hygiene</h2>
                    <ul>
                        <li>Wet wipes</li>
                        <li>Mini soap</li>
                        <li>Trash bags (3–5 pcs)</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default ExtendedCrate;