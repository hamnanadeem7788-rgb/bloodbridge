import { FaShieldAlt, FaRegLightbulb } from "react-icons/fa";

function MissionVision() {
  return (
    <section className="mission-vision">

      {/* Heading */}

      <div className="mission-header">

        <span className="section-badge">
          WHO WE ARE
        </span>

        <h2>
          Our <span>Mission & Vision</span>
        </h2>

        <p>
          Building a digital blood donation network powered by
          technology, community, and compassion.
        </p>

      </div>


      {/* Cards */}

      <div className="mission-cards">

        {/* Mission */}

        <div className="mission-card">

          <div className="mission-icon">
            <FaShieldAlt />
          </div>

          <h3>Our Mission</h3>

          <p>
            Our mission is to make blood donation simple, accessible,
            and reliable for everyone. BloodBridge connects generous
            blood donors with patients and families searching for blood,
            especially during emergencies when every second matters.
            We aim to use technology to make the process faster while
            encouraging people to become regular blood donors and support
            their communities.
          </p>

        </div>


        {/* Vision */}

        <div className="mission-card">

          <div className="mission-icon">
            <FaRegLightbulb />
          </div>

          <h3>Our Vision</h3>

          <p>
            We envision a future where no patient has to wait helplessly
            because the required blood group is unavailable. BloodBridge
            aims to build a connected and compassionate community where
            donors can easily offer help and people in need can quickly
            find the support they require. Together, we can create a
            stronger blood donation network and help save more lives.
          </p>

        </div>

      </div>

    </section>
  );
}

export default MissionVision;