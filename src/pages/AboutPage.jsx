
import aboutHero from "../assets/about-hero.jpg";
import MissionVision from "../components/MissionVision";
import WhatIsBloodBridge from "../components/WhatIsBloodBridge";
import Features from "../components/Features";
function AboutPage() {
  return (
    <>
      {/* ABOUT HERO */}

      <section
        className="about-hero"
        style={{ backgroundImage: `url(${aboutHero})` }}
      >

        <div className="about-hero-overlay"></div>

        <div className="about-hero-content">

          <span className="about-small-title">
            ABOUT BLOODBRIDGE
          </span>

          <h1>
            Connecting Donors.
            <br />
            <span>Saving Lives.</span>
          </h1>

          <p>
            We connect people willing to donate blood with those
            who need it most — because every drop can make a difference.
          </p>

        </div>

      </section>


      {/* MISSION & VISION */}

      <MissionVision />
      <WhatIsBloodBridge />
      <Features />

    </>
  );
}

export default AboutPage;