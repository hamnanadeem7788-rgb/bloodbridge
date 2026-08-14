import {
  FaUserEdit,
  FaStethoscope,
  FaTint,
  FaCoffee
} from "react-icons/fa";


function DonationProcess() {
  return (
    <section className="donation-process">

      <div className="process-header">

        <span>THE DONATION JOURNEY</span>

        <h2>
          How Blood <strong>Donation Works</strong>
        </h2>

        <p>
          Donating blood is simple, safe, and usually takes only
          a short amount of your time.
        </p>

      </div>


      <div className="process-steps">

        {/* STEP 1 */}
        <div className="process-step">

          <div className="step-number">
            01
          </div>

          <div className="step-icon">
            <FaUserEdit />
          </div>

          <h3>Register</h3>

          <p>
            Provide your basic information and register
            as a blood donor.
          </p>

        </div>


        {/* STEP 2 */}
        <div className="process-step">

          <div className="step-number">
            02
          </div>

          <div className="step-icon">
            <FaStethoscope />
          </div>

          <h3>Health Check</h3>

          <p>
            Our team checks your health and confirms
            that you are ready to donate.
          </p>

        </div>


        {/* STEP 3 */}
        <div className="process-step">

          <div className="step-number">
            03
          </div>

          <div className="step-icon">
            <FaTint />
          </div>

          <h3>Donate Blood</h3>

          <p>
            A trained professional safely collects
            your blood in a comfortable environment.
          </p>

        </div>


        {/* STEP 4 */}
        <div className="process-step">

          <div className="step-number">
            04
          </div>

          <div className="step-icon">
            <FaCoffee />
          </div>

          <h3>Rest & Refresh</h3>

          <p>
            Take a short rest, have some refreshments,
            and get ready to continue your day.
          </p>

        </div>

      </div>

    </section>
  );
}

export default DonationProcess;