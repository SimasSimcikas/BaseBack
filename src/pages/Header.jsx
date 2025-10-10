import React, { useState } from "react";
import '../css/header.css'
import back from '../assets/testlogo.png'
import logo from '../assets/logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleUser, faBars, faCartShopping } from '@fortawesome/free-solid-svg-icons';

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);


    return (
        <div className='main'>
                    {/* mobile */}
                    <div className={`mobile-menu ${menuOpen ? "active" : ""}`}>
                        <span>gear up & go</span>
                        <span>kits</span>
                        <span>backs</span>
                        <span>items</span>

                        <div className="mobile-personal">
                            <div className="mobile-login">
                                <FontAwesomeIcon icon={faCircleUser} />
                                <p>Log in</p>
                            </div>
                            <div className="mobile-cart">
                                <FontAwesomeIcon icon={faCartShopping} />
                                <p>0</p>
                            </div>
                        </div>
                    </div>
                    {/* mobile */}
            <div className="section">

                <div className="logo-container">

                    <a href="#"><img src={back} alt="Backpack" className="backpack"></img><span>base back</span></a>

                </div>

                <div className="logo">
                    <img src={logo} alt="Base Back logo" />
                </div>


                <div
                    className={`burger ${menuOpen ? "rotated" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                <FontAwesomeIcon icon={faBars} />
                </div>

                <div className="navbar-container">

                    <div className="items-box">

                        <span>gear up & go</span>
                        <span>kits</span>
                        <span>backs</span>
                        <span>items</span>

                    </div>

                    <div className="personal-box">

                        <div className="login">
                            <FontAwesomeIcon icon={faCircleUser} />
                            <p>Log in</p>
                        </div>
                        <div className="cart">
                            <FontAwesomeIcon icon={faCartShopping} />
                            <p>0</p>
                        </div>

                    </div>

                </div>

            </div>
        </div>
    )

}

export default Header