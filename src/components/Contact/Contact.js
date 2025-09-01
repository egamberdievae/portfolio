import React, { useState } from "react";
import { sendMessage } from "../../services/api";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await sendMessage(formData);
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setSubmitStatus("error");
      console.error("Xatolik:", error);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Bog'lanish</h2>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Aloqa ma'lumotlari</h3>
            <p>Quyidagi ma'lumotlar orqali men bilan bog'lanishingiz mumkin:</p>
            <div className="contact-details">
              <div className="contact-item">
                <strong>Email:</strong> egamberdiyevae2@gmail.com
              </div>
              <div className="contact-item">
                <strong>Telefon:</strong> +998 95 058 73 52
              </div>
              <div className="contact-item">
                <strong>Manzil:</strong> Toshkent, O'zbekiston
              </div>
            </div>
            <div className="social-links">
              <a href="https://github.com/egamberdievae">GitHub</a>
              <a href="https://www.linkedin.com/in/e-zoza-egamberdieva-5344a7353/">
                LinkedIn
              </a>
              <a
                href="https://t.me/egamberdieva_e
"
              >
                Telegram
              </a>
            </div>
          </div>
          <div className="contact-form">
            <h3>Xabar yuborish</h3>
            {submitStatus === "success" && (
              <div className="alert alert-success">
                Xabaringiz yuborildi! Tez orada siz bilan bog'lanaman.
              </div>
            )}
            {submitStatus === "error" && (
              <div className="alert alert-error">
                Xatolik yuz berdi. Iltimos, keyinroq qayta urunib ko'ring.
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Ism</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Xabar</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Yuborilmoqda..." : "Xabar yuborish"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
