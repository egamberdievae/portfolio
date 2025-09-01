import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>
            Salom, men <span className="highlight">E'zoza</span>
          </h1>
          <h2>Frontend React Dasturchi</h2>
          <p>
            Men yangi texnologiyalar va zamonaviy web ilovalar yaratishni yaxshi
            ko'radigan dasturchiman. Mening asosiy maqsadim foydalanuvchilar
            uchun qulay va chiroyli interfeyslar yaratish.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              Loyihalarim
            </a>
            <a href="#contact" className="btn btn-secondary">
              Bog'lanish
            </a>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-placeholder">
            <img
              src="https://img.pikbest.com/origin/09/05/55/16PpIkbEsT7Ud.png!sw800"
              alt="Hero Image"
              width={"400px"}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
