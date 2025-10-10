// import { useState, useEffect } from "react";
// import "../css/backpackDetail.css";
// import {
//   FaCottonBureau,
//   FaWind,
//   FaDroplet
// } from "react-icons/fa6";
// import { FaShoppingBag } from "react-icons/fa";

// import casualIntro from "../assets/backpacks/casual-intro.png";
// import backpackImage from "../assets/backpacks/back1.png";
// import Hiking2 from '../assets/backpacks/hiking2.png';
// import Casual1 from '../assets/backpacks/casual1.png';
// import Tactical1 from '../assets/backpacks/tactical1.png';
// import Casual2 from '../assets/backpacks/casual2.png';
// import Tactical3 from '../assets/backpacks/tactical2.png';


// function BackpackDetail({ type, onClose }) {
//   const [animationClass, setAnimationClass] = useState("modal-animate-in");

//   useEffect(() => {
//     setAnimationClass("modal-animate-in");
//   }, []);

//   const handleClose = () => {
//     setAnimationClass("modal-animate-out");
//     setTimeout(() => {
//       onClose();
//     }, 400);
//   };

//   const data = {
//     casual: {
//       title: "CASUAL",
//       image: casualIntro, Hiking2,
//       description: "Everyday comfort meets practical design. Perfect for commuting, light travel, or daily carry.",
//       features: [
//         { icon: <FaCottonBureau className="icon"/>, text: "100% Cotton Canvas Exterior" },
//         { icon: <FaWind className="icon"/>, text: "Padded Laptop Sleeve (15.6\")" },
//         { icon: <FaDroplet className="icon"/>, text: "Ergonomic, Breathable Shoulder Straps" },
//         { icon: <FaShoppingBag className="icon"/>, text: "Water-Resistant Coating" }
//       ]
//     },
//     hiking: {
//       title: "HIKING",
//       image: casualIntro,
//       description: "Engineered for the wild. Built to endure rough terrain and long-distance hikes with maximum comfort.",
//       features: [
//         { icon: <FaDroplet className="icon"/>, text: "Weatherproof Shell Material" },
//         { icon: <FaWind className="icon"/>, text: "Ventilated Back Panel" },
//         { icon: <FaCottonBureau className="icon"/>, text: "Reinforced Load-Bearing Straps" },
//         { icon: <FaShoppingBag className="icon"/>, text: "External Gear Loops" }
//       ]
//     },
//     tactical: {
//       title: "TACTICAL",
//       image: casualIntro,
//       description: "Mission-ready and rugged. Designed for tactical scenarios, survivalists, or hardcore adventurers.",
//       features: [
//         { icon: <FaShoppingBag className="icon"/>, text: "MOLLE System Integration" },
//         { icon: <FaDroplet className="icon"/>, text: "Hydration Bladder Compatibility" },
//         { icon: <FaWind className="icon"/>, text: "Quick Access Compartments" },
//         { icon: <FaCottonBureau className="icon"/>, text: "Heavy-Duty Zippers & Stitching" }
//       ]
//     }
//   };

//   const current = data[type] || data.casual;

//   return (
//     <div className="modal-overlay">
//       <div className={`modal-main ${animationClass}`}>
//         <button className="modal-close" onClick={handleClose}>Back</button>
//         <img src={current.image} alt={`${type} intro`} />
//         <h1 className="hero-title">Carry Comfort. Move Freely.</h1>

//         <div className="modal-content">
//           <div className="description-content">
//             <div className="description-section">
//               <h2>{current.title}</h2>
//               <p className="p">{current.description}</p>
//               <ul>
//                 {current.features.map((item, index) => (
//                   <li key={index}>
//                     {item.icon}
//                     {item.text}
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div className="product-section">
//               <div className="product-box">
//                 <img src={backpackImage} alt="Backpack" />
//                 <p className="product-title">Live Action</p>
//                 <p className="price">19.99$</p>
//               </div>
//               <div className="product-box">
//                 <img src={backpackImage} alt="Backpack" />
//                 <p className="product-title">Live Action</p>
//                 <p className="price">19.99$</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default BackpackDetail;
import { useState, useEffect } from "react";
import "../css/backpackDetail.css";
import {
  FaCottonBureau,
  FaWind,
  FaDroplet
} from "react-icons/fa6";
import { FaShoppingBag } from "react-icons/fa";

import casualIntro from "../assets/backpacks/casual-intro.png";
import backpackImage from "../assets/backpacks/back1.png";
import Hiking2 from '../assets/backpacks/hiking2.png';
import Casual1 from '../assets/backpacks/casual1.png';
import Casual2 from '../assets/backpacks/casual2.png';
import Tactical1 from '../assets/backpacks/tactical1.png';
import Tactical2 from '../assets/backpacks/tactical2.png';

function BackpackDetail({ type, onClose }) {
  const [animationClass, setAnimationClass] = useState("modal-animate-in");

  useEffect(() => {
    setAnimationClass("modal-animate-in");
  }, []);

  const handleClose = () => {
    setAnimationClass("modal-animate-out");
    setTimeout(() => {
      onClose();
    }, 400);
  };

  const data = {
    casual: {
      title: "CASUAL",
      image: casualIntro,
      description: "Everyday comfort meets practical design. Perfect for commuting, light travel, or daily carry.",
      features: [
        { icon: <FaCottonBureau className="icon"/>, text: "100% Cotton Canvas Exterior" },
        { icon: <FaWind className="icon"/>, text: "Padded Laptop Sleeve (15.6\")" },
        { icon: <FaDroplet className="icon"/>, text: "Ergonomic, Breathable Shoulder Straps" },
        { icon: <FaShoppingBag className="icon"/>, text: "Water-Resistant Coating" }
      ],
      images: [Casual1, Casual2]
    },
    hiking: {
      title: "HIKING",
      image: casualIntro,
      description: "Engineered for the wild. Built to endure rough terrain and long-distance hikes with maximum comfort.",
      features: [
        { icon: <FaDroplet className="icon"/>, text: "Weatherproof Shell Material" },
        { icon: <FaWind className="icon"/>, text: "Ventilated Back Panel" },
        { icon: <FaCottonBureau className="icon"/>, text: "Reinforced Load-Bearing Straps" },
        { icon: <FaShoppingBag className="icon"/>, text: "External Gear Loops" }
      ],
      images: [backpackImage, Hiking2]
    },
    tactical: {
      title: "TACTICAL",
      image: casualIntro,
      description: "Mission-ready and rugged. Designed for tactical scenarios, survivalists, or hardcore adventurers.",
      features: [
        { icon: <FaShoppingBag className="icon"/>, text: "MOLLE System Integration" },
        { icon: <FaDroplet className="icon"/>, text: "Hydration Bladder Compatibility" },
        { icon: <FaWind className="icon"/>, text: "Quick Access Compartments" },
        { icon: <FaCottonBureau className="icon"/>, text: "Heavy-Duty Zippers & Stitching" }
      ],
      images: [Tactical1, Tactical2]
    }
  };

  const current = data[type] || data.casual;

  return (
    <div className="modal-overlay">
      <div className={`modal-main ${animationClass}`}>
        <button className="modal-close" onClick={handleClose}>Back</button>
        <img src={current.image} alt={`${type} intro`} />
        <h1 className="hero-title">Carry Comfort. Move Freely.</h1>

        <div className="modal-content">
          <div className="description-content">
            <div className="description-section">
              <h2>{current.title}</h2>
              <p className="p">{current.description}</p>
              <ul>
                {current.features.map((item, index) => (
                  <li key={index}>
                    {item.icon}
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="product-section">
              {current.images.map((img, index) => (
                <div className="product-box" key={index}>
                  <img src={img} alt="Backpack" />
                  <p className="product-title">Live Action</p>
                  <p className="price">19.99$</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default BackpackDetail;
