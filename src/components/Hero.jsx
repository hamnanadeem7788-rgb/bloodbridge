import heroImage from "../assets/hero.jpg";

import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-overlay"></div>

      <div className="hero-content">
       
        <h1>
          YOUR BLOOD CAN<br />
          SAVE A LIFE
        </h1>

        <p>
          One donation can make a difference.
        </p>
<br></br>
        <div className="hero-buttons">
         <Link to="/donate-blood" className="donate-btn">
  DONATE NOW
</Link>

<Link to="/request-blood" className="request-btn">
  REQUEST BLOOD
</Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;