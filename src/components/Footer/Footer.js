import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <h3>Xullas</h3>
            <p>Frontend React Dasturchi</p>
          </div>
          <div className="footer-links">
            <a href="#about">Men haqimda</a>
            <a href="#projects">Loyihalar</a>
            <a href="#contact">Bog'lanish</a>
          </div>
          <div className="footer-social">
            <a href="https://github.com/egamberdievae">GitHub</a>
            <a href="https://www.linkedin.com/in/e-zoza-egamberdieva-5344a7353/">
              LinkedIn
            </a>
            <a href="https://t.me/egamberdieva_e">Telegram</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Xullas. Barcha huquqlar
            himoyalangan.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
