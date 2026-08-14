
import workVideo from "../assets/bloodbridge-work.mp4";

function HowItWorks() {
  return (
    <section className="how-it-works">

      <div className="how-header">
        <span>HOW BLOODBRIDGE WORKS</span>

        <h2>
          Together, We <span>Save Lives</span>
        </h2>

        <p>
          From finding a donor to reaching someone in need,
          BloodBridge helps connect every drop with a life that needs it.
        </p>
      </div>

      <div className="how-container">

        {/* Video */}
        <div className="how-video">
          <video controls>
            <source src={workVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Steps */}
        <div className="how-steps">

          <div className="work-step">
            <div className="step-number">01</div>

            <div>
              <h3>Register as a Donor</h3>
              <p>
                Join our community and provide your basic information
                to become a potential blood donor.
              </p>
            </div>
          </div>

          <div className="work-step">
            <div className="step-number">02</div>

            <div>
              <h3>Donate Blood</h3>
              <p>
                Donate blood and become someone's reason to keep fighting.
              </p>
            </div>
          </div>

          <div className="work-step">
            <div className="step-number">03</div>

            <div>
              <h3>Safe & Verified</h3>
              <p>
                Blood is carefully handled and matched according to
                the required blood group.
              </p>
            </div>
          </div>

          <div className="work-step">
            <div className="step-number">04</div>

            <div>
              <h3>Reach Those in Need</h3>
              <p>
                Help connect available blood with patients who need it.
              </p>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}

export default HowItWorks;