import {
  FaHeartbeat,
  FaHandHoldingHeart,
  FaUsers
} from "react-icons/fa";


function WhyDonate() {
  return (
    <section className="why-donate">

      <div className="why-donate-header">

        <span>WHY DONATE?</span>

        <h2>
          Your Blood Can <strong>Save Lives</strong>
        </h2>

        <p>
          Every blood donation has the power to help someone in need.
          Your small act of kindness can bring hope to patients,
          families, and communities.
        </p>

      </div>


      <div className="donate-benefits">

        {/* Card 1 */}
        <div className="donate-benefit-card">

          <div className="benefit-icon">
            <FaHeartbeat />
          </div>

          <h3>Save Lives</h3>

          <p>
            Your donated blood can help patients during emergencies,
            surgeries, accidents, and medical treatments.
          </p>

        </div>


        {/* Card 2 */}
        <div className="donate-benefit-card">

          <div className="benefit-icon">
            <FaHandHoldingHeart />
          </div>

          <h3>Give Hope</h3>

          <p>
            A single donation can give patients and their families
            hope during one of the most difficult moments of their lives.
          </p>

        </div>


        {/* Card 3 */}
        <div className="donate-benefit-card">

          <div className="benefit-icon">
            <FaUsers />
          </div>

          <h3>Help Your Community</h3>

          <p>
            Become part of a caring community that works together
            to make blood available whenever it is needed.
          </p>

        </div>

      </div>

    </section>
  );
}

export default WhyDonate;