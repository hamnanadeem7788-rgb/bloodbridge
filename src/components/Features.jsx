import {
  FaHeartbeat,
  FaUserPlus,
  FaMapMarkerAlt,
  FaBell
} from "react-icons/fa";


function Features() {
  return (
    <section className="features-section">

      {/* Section Heading */}

      <div className="features-header">

        <span className="features-badge">
          BLOODBRIDGE FEATURES
        </span>

        <h2>
          Everything You Need to
          <span> Save Lives</span>
        </h2>

        <p>
          Powerful features designed to connect blood donors and
          recipients quickly and make blood donation easier for everyone.
        </p>

      </div>


      {/* Feature Cards */}

      <div className="features-container">

        {/* Card 1 */}

        <div className="feature-card">

          <div className="feature-icon">
            <FaHeartbeat />
          </div>

          <h3>Real-Time Blood Requests</h3>

          <p>
            View urgent blood requests and help people who need
            a specific blood group during emergencies.
          </p>

        </div>


        {/* Card 2 */}

        <div className="feature-card">

          <div className="feature-icon">
            <FaUserPlus />
          </div>

          <h3>Register as a Donor</h3>

          <p>
            Create your donor profile and become part of a
            community that helps save lives through blood donation.
          </p>

        </div>


        {/* Card 3 */}

        <div className="feature-card">

          <div className="feature-icon">
            <FaMapMarkerAlt />
          </div>

          <h3>Nearby Blood Centers</h3>

          <p>
            Find nearby hospitals, blood banks and donation
            centers where you can donate or receive blood.
          </p>

        </div>


        {/* Card 4 */}

        <div className="feature-card">

          <div className="feature-icon">
            <FaBell />
          </div>

          <h3>Emergency Alerts</h3>

          <p>
            Stay informed about urgent blood requirements and
            respond quickly when your blood group is needed.
          </p>

        </div>

      </div>

    </section>
  );
}

export default Features;