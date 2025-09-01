import React from "react";
import { Link } from "react-router-dom";

const Navigation = ({ isOpen, toggleMenu }) => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    toggleMenu();
  };

  return (
    <nav className={`nav ${isOpen ? "nav-open" : ""}`}>
      <ul>
        <li>
          <Link to="/" onClick={() => scrollToSection("hero")}>
            Bosh sahifa
          </Link>
        </li>
        <li>
          <a href="#about" onClick={() => scrollToSection("about")}>
            Men haqimda
          </a>
        </li>
        <li>
          <a href="#projects" onClick={() => scrollToSection("projects")}>
            Loyihalar
          </a>
        </li>
        <li>
          <a href="#skills" onClick={() => scrollToSection("skills")}>
            Ko'nikmalar
          </a>
        </li>
        <li>
          <a href="#contact" onClick={() => scrollToSection("contact")}>
            Aloqa
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
