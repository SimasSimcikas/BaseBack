import React from "react";
import "../css/introduction.css";
import video from "../assets/video.mp4"; // naujas tavo sujungtas failas

function Introduction() {
  return (
    <div className="intro">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="video-bg"
      >
        <source src={video} type="video/mp4" />
      </video>

      <div className="intro-name">
        <h1>your base on your back.</h1>
        <span>Essentials that carry you through</span>
      </div>

    </div>
  );
}

export default Introduction;
