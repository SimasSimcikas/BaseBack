import React, { useState } from "react";
import '../css/gearup.css'
import Boots1 from '../assets/clothes/boots.png';
import Boots2 from '../assets/clothes/boots2.png';
import Socks1 from '../assets/clothes/socks1.png';
import Socks2 from '../assets/clothes/socks2.png';
import Shirt1 from '../assets/clothes/shirt1.png';
import Shirt2 from '../assets/clothes/shirt2.png';
import Pants1 from '../assets/clothes/pants1.png';
import Pants2 from '../assets/clothes/pants2.png';
import Sweater1 from '../assets/clothes/sweater1.png';
import Sweater2 from '../assets/clothes/sweater2.png';

function Gearup() {

    return (
        
        <div className="Gearup-main">

            <div className="Gearup-intro">
                <h1>Layer Up. Head Out. Conquer the Trail.</h1>
                <h4>Stay dry, warm and ready - gear that keeps up with every step</h4>
            </div>

            <div className="Gearup-section">

                <div className="Gearup-container">

                    <div className="Gearup-box">
                        <h5>Boots</h5>
                        <div className="Gearup-item">
                            <img src={Boots1} alt="Boots1" />
                        </div>
                        <div className="Gearup-item">
                            <img src={Boots2} alt="Boots2" />
                        </div>
                    </div>
                    <div className="Gearup-box">
                        <h5>Socks</h5>
                        <div className="Gearup-item">
                            <img src={Socks1} alt="Socks1" />
                        </div>
                        <div className="Gearup-item">
                            <img src={Socks2} alt="Socks2" />
                        </div>
                    </div>
                    <div className="Gearup-box">
                        <h5>Pants</h5>
                        <div className="Gearup-item">
                            <img src={Pants1} alt="Pants1" />
                        </div>
                        <div className="Gearup-item">
                            <img src={Pants2} alt="Pants2" />
                        </div>
                    </div>
                    <div className="Gearup-box">
                        <h5>T-shirts</h5>
                        <div className="Gearup-item">
                            <img src={Shirt1} alt="Shirt1" />
                        </div>
                        <div className="Gearup-item">
                            <img src={Shirt2} alt="Shirt2" />
                        </div>
                    </div>
                    <div className="Gearup-box">
                        <h5>Sweaters</h5>
                        <div className="Gearup-item">
                            <img src={Sweater1} alt="Sweater1" />
                        </div>
                        <div className="Gearup-item">
                            <img src={Sweater2} alt="Sweater2" />
                        </div>
                    </div>

                </div>

            </div>

        </div>

    );
}

export default Gearup;