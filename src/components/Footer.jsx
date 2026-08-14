import { useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

function Footer() {

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [subscribed, setSubscribed] = useState(false);


  const handleSubscribe = (e) => {
  e.preventDefault();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    setMessage("Please enter a valid email address.");
    setSubscribed(false);
    return;
  }

  setMessage("Successfully subscribed!");
  setSubscribed(true);

  setTimeout(() => {
    setSubscribed(false);
    setEmail("");
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, 2000);
};

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* COLUMN 1 */}

        <div className="footer-column footer-about">

          <h2>
            Blood<span>Bridge</span>
          </h2>

          <p>
            Pakistan's leading blood donation platform
            connecting donors with people in need.
          </p>

          <h3>Visit Our Social Media</h3>

          <div className="social-links">

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-image facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-image instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.youtube.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-image youtube"
            >
              <FaYoutube />
            </a>

          </div>

        </div>


        {/* COLUMN 2 */}

        <div className="footer-column">

          <h2>Quick Links</h2>

          <a href="#">Contact Us</a>
          <a href="#">About Us</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>

        </div>


        {/* COLUMN 3 */}

        <div className="footer-column">

          <h2>Emergency Services</h2>

          <a href="#">Ambulances</a>
          <a href="#">Nearby Hospitals</a>
          <a href="#">Blood Banks</a>
          <a href="#">Foundations</a>

        </div>


        {/* COLUMN 4 */}

        <div className="footer-column join-team">

          <h2>Join Our Team</h2>

          <a href="#">Perks</a>
          <a href="#">Benefits</a>


          {/* NEWSLETTER */}

          <div className="newsletter">

            <h3>Subscribe to Our Newsletter</h3>

            <form onSubmit={handleSubscribe}>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setMessage("");
                }}
              />

              <button type="submit">
                {subscribed ? "Subscribed ✓" : "Subscribe"}
              </button>

            </form>

            {message && (
              <p
                className={
                  subscribed
                    ? "newsletter-success"
                    : "newsletter-error"
                }
              >
                {message}
              </p>
            )}

          </div>

        </div>

      </div>


      {/* COPYRIGHT */}

      <div className="footer-bottom">

        <p>
          © 2026 <span>BloodBridge</span> with
          <b> ❤️ </b> in Pakistan.
        </p>

      </div>

    </footer>
  );
}

export default Footer;