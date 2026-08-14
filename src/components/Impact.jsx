
import impactImage from "../assets/impact.jpg";

function Impact() {
  return (
    <section className="impact-section">

      {/* Left Side */}
      <div className="impact-content">

        <span className="impact-subtitle">
          OUR IMPACT
        </span>

        <h2>
          Together, We Can <span>Save Lives</span>
        </h2>

        <p>
          Every blood donation brings hope to someone in need.
          At BloodBridge, we connect generous donors with patients
          who need blood and work to make lifesaving support more accessible.
        </p>

        <div className="impact-stats">

          <div className="impact-card">
            <h3>10K+</h3>
            <p>Registered Donors</p>
          </div>

          <div className="impact-card">
            <h3>8.5K+</h3>
            <p>Lives Saved</p>
          </div>

          <div className="impact-card">
            <h3>120+</h3>
            <p>Blood Camps</p>
          </div>

          <div className="impact-card">
            <h3>85+</h3>
            <p>Blood Drives</p>
          </div>

        </div>

      </div>

      {/* Right Side */}
      <div className="impact-image">
        <img
          src={impactImage}
          alt="Blood donation"
        />

        
      </div>

    </section>
  );
}

export default Impact;