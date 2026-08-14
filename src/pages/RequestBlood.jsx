import { useState } from "react";


import requestHero from "../assets/request-blood-hero.jpg";

const bloodRequests = [
  {
    bloodGroup: "A+",
    hospital: "Gulab Devi Hospital",
    city: "Lahore",
    name: "Imran",
    contact: "03001234567",
  },
  {
    bloodGroup: "B-",
    hospital: "Shahbaz Sharif Mother & Children Complex",
    city: "Sheikhupura",
    name: "Ahmed",
    contact: "03111234567",
  },
  {
    bloodGroup: "AB+",
    hospital: "Fauji Foundation Hospital",
    city: "Multan",
    name: "Fatima",
    contact: "03265998367",
  },
  {
    bloodGroup: "O+",
    hospital: "Services Hospital",
    city: "Lahore",
    name: "Ali",
    contact: "03331234567",
  },
  {
    bloodGroup: "A-",
    hospital: "Mayo Hospital",
    city: "Lahore",
    name: "Sara",
    contact: "03451234567",
  },
  {
    bloodGroup: "O-",
    hospital: "Jinnah Hospital",
    city: "Lahore",
    name: "Hassan",
    contact: "03009876543",
  },
];

function RequestBlood() {
  const [search, setSearch] = useState("");

  const filteredRequests = bloodRequests.filter((request) =>
    `${request.bloodGroup} ${request.city} ${request.hospital}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <main className="request-page">

      {/* HERO */}
      <section
        className="request-hero"
        style={{ backgroundImage: `url(${requestHero})` }}
      >
        <div className="request-overlay"></div>

        <div className="request-hero-content">
          <h1>BLOOD REQUESTS</h1>
          <p>
            Find urgent blood requests and help save a life.
          </p>
        </div>
      </section>


      {/* REQUESTS */}
      <section className="requests-section">

        <div className="requests-heading">
          <span>FIND BLOOD</span>

          <h2>
            BLOOD <strong>REQUESTS</strong>
          </h2>

          <p>
            Search for blood requests by blood group, city or hospital.
          </p>
        </div>


        {/* SEARCH */}
        <div className="request-search">

          <input
            type="text"
            placeholder="Search with blood group or city"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button>
            SEARCH
          </button>

        </div>


        {/* CARDS */}
        <div className="request-grid">

          {filteredRequests.length > 0 ? (
            filteredRequests.map((request, index) => (

              <div className="request-card" key={index}>

                <div className="request-card-top">

                  <div>
                    <span className="label">Blood Group</span>
                    <span className="blood-group">
                      {request.bloodGroup}
                    </span>
                  </div>

                  <span className="new-badge">
                    New
                  </span>

                </div>


                <div className="request-detail">
                  <span>Hospital</span>
                  <p>{request.hospital}</p>
                </div>


                <div className="request-detail">
                  <span>City</span>
                  <p>{request.city}</p>
                </div>


                <div className="request-detail">
                  <span>Patient</span>
                  <p>{request.name}</p>
                </div>


                <div className="request-detail">
                  <span>Contact</span>
                  <p>{request.contact}</p>
                </div>


                <button className="contact-donor-btn">
                  CONTACT
                </button>

              </div>

            ))
          ) : (
            <p className="no-results">
              No blood requests found.
            </p>
          )}

        </div>

      </section>

    </main>
  );
}

export default RequestBlood;