import React, { useState } from "react";
import '../css/introcrates.css'
import crates from '../assets/crates.png'

function IntroCrates() {

    return (

        <div className="intro-crates">
            <img src={crates} alt="Crates" />
            <div className="crates-content">
                <h1>Survival Box – Your Home Emergency Lifeline</h1>
                <p>
                    Ready for any crisis – everything you need in one compact box.
                </p>

                <div className="crates-features desktop-features">
                    <ul>
                        <li>✓ Long-lasting food & clean water</li>
                        <li>✓ Backup power & lighting</li>
                        <li>✓ First aid & medical essentials</li>
                    </ul>
                    <ul>
                        <li>✓ Compact – easy to store anywhere</li>
                        <li>✓ Ready for any emergency</li>
                        <li>✓ Sealed & durable container</li>
                    </ul>
                </div>
             
                <div className="crates-features mobile-features">
                    <ul>
                        <li>✓ Long-lasting food & clean water</li>
                        <li>✓ Backup power & lighting</li>
                        <li>✓ First aid & medical essentials</li>
                    </ul>
                </div>
                
            </div>
        </div>
    );

}

export default IntroCrates;