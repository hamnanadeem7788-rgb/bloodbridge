import {
  FaBirthdayCake,
  FaWeight,
  FaHeartbeat,
  FaCheckCircle
} from "react-icons/fa";


function DonationEligibility() {
  return (
    <section className="eligibility-section">

      <div className="eligibility-header">

        <span>BEFORE YOU DONATE</span>

        <h2>
          Who Can <strong>Donate Blood?</strong>
        </h2>

        <p>
          Blood donation is a simple and safe way to help others.
          Make sure you meet these basic requirements before donating.
        </p>

      </div>


      <div className="eligibility-content">

        {/* Age */}
        <div className="eligibility-card">

          <div className="eligibility-icon">
            <FaBirthdayCake />
          </div>

          <div>
            <h3>Age Requirement</h3>

            <p>
              You should generally be between 18 and 60 years
              old to donate blood.
            </p>
          </div>

        </div>


        {/* Weight */}
        <div className="eligibility-card">

          <div className="eligibility-icon">
            <FaWeight />
          </div>

          <div>
            <h3>Healthy Weight</h3>

            <p>
              You should meet the minimum healthy weight
              requirement for blood donation.
            </p>
          </div>

        </div>


        {/* Health */}
        <div className="eligibility-card">

          <div className="eligibility-icon">
            <FaHeartbeat />
          </div>

          <div>
            <h3>Good Health</h3>

            <p>
              You should be feeling healthy and free from
              serious illness when donating.
            </p>

          </div>

        </div>


        {/* General */}
        <div className="eligibility-card">

          <div className="eligibility-icon">
            <FaCheckCircle />
          </div>

          <div>
            <h3>Ready to Donate</h3>

            <p>
              Make sure you have eaten properly, stayed hydrated,
              and are ready for the donation process.
            </p>

          </div>

        </div>

      </div>


      <div className="eligibility-note">

        <strong>Important:</strong>

        <span>
          Eligibility requirements can vary. Our medical team
          will check your health before accepting your donation.
        </span>

      </div>

    </section>
  );
}

export default DonationEligibility;