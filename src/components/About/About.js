import React from "react";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">Men haqimda</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Men frontend dasturchi bo'lib, React.js asosida turli xil web
              ilovalar yaratishga ixtisoslashganman. Dasturlashni 1 yildan beri
              o'rganib kelmoqdaman va bu vaqt ichida ko'plab loyihalarni amalga
              oshirdim.
            </p>
            <p>
              Mening asosiy maqsadim - foydalanuvchilar uchun qulay, tez va
              chiroyli web ilovalar yaratish. Har bir loyihada yangi
              texnologiyalarni o'rganish va qo'llashga harakat qilaman.
            </p>
            <p>
              Bo'sh vaqtimda yangi texnologiyalar haqida maqolalar o'qishni, kod
              yozishni va loyihalar yaratishni yaxshi ko'raman. Hozirda "Fayz
              Ta'lim" da dars berishni davom ettiriyapman.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat">
              <h3>1+</h3>
              <p>Yillik tajriba</p>
            </div>
            <div className="stat">
              <h3>10+</h3>
              <p>Yakunlangan loyihalar</p>
            </div>
            <div className="stat">
              <h3>20+</h3>
              <p>Xursand mijozlar</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
