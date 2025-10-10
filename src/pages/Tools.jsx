import React, { useState } from "react";
import '../css/tools.css';
import backpack from '../assets/backpack.png';
import kits from '../assets/kits.png';
import gearup from '../assets/gearup.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleUser, faBars, faCartShopping } from '@fortawesome/free-solid-svg-icons';

function Tools() {

    return (
        <div className="tools-main">
            
            <div className="tools-intro">
                <h1>your outdoor survival starts here</h1>
            </div>

            <div className="tools-container">

                <div className="tools-box">

                    <img src={backpack} alt="Backpack" />

                    <div className="tools-name">
                        <span>BACKPACKS</span>
                        <p>Rugged packs for every mission, big or small.</p>
                    </div>

                </div>
                <div className="tools-box">

                    <img src={gearup} alt="Gear UP & Go" />

                    <div className="tools-name">
                        <span>GEAR UP & GO</span>
                        <p>Realiable layers and tools for the trail.</p>
                    </div>

                </div>
                <div className="tools-box">

                    <img src={kits} alt="Kits" />

                    <div className="tools-name">
                        <span>KITS</span>
                        <p>Curated survival gear for any challenge.</p>
                    </div>

                </div>

            </div>

        </div>
    )

}

export default Tools