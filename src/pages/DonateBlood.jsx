import WhyDonate from "../components/WhyDonate";
import donateHero from "../assets/donate-blood-hero.jpg";
import DonationEligibility from "../components/DonationEligibility";
import DonationProcess from "../components/DonationProcess";
import BecomeDonor from "../components/BecomeDonor";
function DonateBlood() {
  return (
    <main className="donate-page">

      <section
        className="donate-hero"
        style={{ backgroundImage: `url(${donateHero})` }}
      >

        <div className="donate-overlay"></div>

        <div className="donate-hero-content">

          <span className="donate-badge">
            BECOME A BLOOD DONOR
          </span>

          <h1>
            Donate Blood,
            <span> Save Lives</span>
          </h1>

          <p>
            One donation can make a difference.
            Your blood can give someone another chance at life.
          </p>

          <button className="donate-hero-btn">
            DONATE NOW
          </button>

        </div>

      </section>
<WhyDonate />
<DonationEligibility />
<DonationProcess />
<BecomeDonor />
    </main>
  );
}

export default DonateBlood;