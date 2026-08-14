

function WhatIsBloodBridge() {
  return (
    <section className="bloodbridge-info">

      <div className="bloodbridge-card">

        <span className="bloodbridge-label">
          OUR PURPOSE
        </span>

        <h2>
          What is <span>BloodBridge?</span>
        </h2>

        <p className="bloodbridge-intro">
          BloodBridge is a digital blood donation platform designed to
          create a seamless connection between blood donors and people
          who need blood during emergencies.
        </p>


        <div className="blood-flow">

          {/* Donor */}

          <div className="blood-step">
            <div className="blood-drop">
              🩸
            </div>

            <h3>Blood Donor</h3>

            <p>
              A generous person registers as a donor
              and offers blood to help someone in need.
            </p>
          </div>


          {/* Connection */}

          <div className="blood-connector">
            <span>→</span>
          </div>


          {/* BloodBridge */}

          <div className="blood-step center-step">

            <div className="bloodbridge-circle">
              BB
            </div>

            <h3>BloodBridge</h3>

            <p>
              We connect compatible donors with
              patients and families looking for blood.
            </p>

          </div>


          {/* Connection */}

          <div className="blood-connector">
            <span>→</span>
          </div>


          {/* Recipient */}

          <div className="blood-step">

            <div className="recipient-icon">
              ❤️
            </div>

            <h3>Blood Recipient</h3>

            <p>
              Patients can find the blood they need
              quickly, especially during emergencies.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default WhatIsBloodBridge;