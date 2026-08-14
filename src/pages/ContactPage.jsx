import contactHero from "../assets/contact.jpg";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt
} from "react-icons/fa";



function ContactPage() {

   const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };


 const handleSubmit = (e) => {
  e.preventDefault();

  if (
    !formData.name ||
    !formData.email ||
    !formData.subject ||
    !formData.message
  ) {
    alert("Please fill in all fields.");
    return;
  }

  if (!formData.email.includes("@")) {
    alert("Please enter a valid email address.");
    return;
  }

  // Success message show
  setSubmitted(true);

  // Form clear
  setFormData({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  // 2 seconds baad Home page
  setTimeout(() => {
    setSubmitted(false);
    navigate("/");
  }, 2000);
};

  return (
    <main className="contact-page">

      {/* =========================
          CONTACT HERO
      ========================= */}

      <section
  className="contact-hero"
  style={{ backgroundImage: `url(${contactHero})` }}
>
        <h1>
          Contact <span>Us</span>
        </h1>

       

      </section>


      {/* =========================
          CONTACT CONTENT
      ========================= */}

      <section className="contact-section">

        <div className="contact-container">


          {/* LEFT SIDE */}

          <div className="contact-info">

            <h2>
              Contact Information
            </h2>

            <p className="contact-intro">
              Fill out the form and our team will get back to you
              as soon as possible.
            </p>


            {/* Phone */}

            <div className="contact-detail">

              <div className="contact-icon">
                <FaPhoneAlt />
              </div>

              <div>
                <span>CALL US</span>
                <h3>+92 300 1234567</h3>
              </div>

            </div>


            {/* Email */}

            <div className="contact-detail">

              <div className="contact-icon">
                <FaEnvelope />
              </div>

              <div>
                <span>EMAIL US</span>
                <h3>support@bloodbridge.pk</h3>
              </div>

            </div>


            {/* Location */}

            <div className="contact-detail">

              <div className="contact-icon">
                <FaMapMarkerAlt />
              </div>

              <div>
                <span>OUR LOCATION</span>
                <h3>Lahore, Pakistan</h3>
              </div>

            </div>

          </div>


          {/* RIGHT SIDE FORM */}

          <div className="contact-form-box">

            <form onSubmit={handleSubmit}>

              <div className="form-row">

                <div className="form-group">

                  <label>Full Name</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                  />

                </div>


                <div className="form-group">

                  <label>Email Address</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                  />

                </div>

              </div>


              <div className="form-group">

                <label>Subject</label>

                <input
                  type="text"
                  name="subject"
                  placeholder="How can we help you?"
                  value={formData.subject}
                  onChange={handleChange}
                />

              </div>


              <div className="form-group">

                <label>Message</label>

                <textarea
                  name="message"
                  rows="6"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>

              </div>


              <button
                type="submit"
                className="contact-submit"
              >
                Send Message
              </button>


              {submitted && (
                <p className="success-message">
                  ✓ Your message has been sent successfully!
                </p>
              )}

            </form>

          </div>

        </div>

      </section>


      {/* =========================
          MAP
      ========================= */}

      <section className="map-section">

        <div className="map-heading">

          <span>FIND US</span>

          <h2>
            Our Location
          </h2>

        </div>

        <div className="map-container">

          <iframe
            src="https://www.google.com/maps?q=Lahore,Pakistan&output=embed"
            title="BloodBridge Location"
            loading="lazy"
            allowFullScreen
          ></iframe>

        </div>

      </section>

    </main>
  );
}

export default ContactPage;