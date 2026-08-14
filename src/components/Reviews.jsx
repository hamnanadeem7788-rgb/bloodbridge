import { useState } from "react";
import { FaStar, FaQuoteLeft, FaChevronLeft, FaChevronRight } from "react-icons/fa";


const reviews = [
  {
    name: "Ayesha Khan",
    role: "Blood Donor",
    image: "https://i.pravatar.cc/150?img=47",
    review:
      "Donating blood through BloodBridge made me realize that one small act can give someone another chance at life.",
  },

  {
    name: "Sara Ahmed",
    role: "Volunteer",
    image: "https://i.pravatar.cc/150?img=44",
    review:
      "Being part of a blood donation campaign was an amazing experience. It showed me how powerful a community can be.",
  },

  {
    name: "Hassan Ali",
    role: "Blood Donor",
    image: "https://i.pravatar.cc/150?img=12",
    review:
      "The process was simple and easy. I am happy that my donation could help someone in need.",
  },

  {
    name: "Maham Raza",
    role: "Donor",
    image: "https://i.pravatar.cc/150?img=32",
    review:
      "BloodBridge inspired me to become a regular donor. Every drop really can make a difference.",
  },
];

function Reviews() {
  const [current, setCurrent] = useState(0);

  const previousReview = () => {
    setCurrent(
      current === 0 ? reviews.length - 1 : current - 1
    );
  };

  const nextReview = () => {
    setCurrent(
      current === reviews.length - 1 ? 0 : current + 1
    );
  };

  const review = reviews[current];

  return (
    <section className="reviews-section">

      <div className="reviews-header">

        <span>SUCCESS STORIES</span>

        <h2>
          Stories That <strong>Inspire Hope</strong>
        </h2>

        <p>
          Every donor has a story, and every donation has the
          power to create a new one.
        </p>

      </div>


      <div className="review-card">

        <FaQuoteLeft className="quote-icon" />

        <div className="review-stars">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
        </div>

        <p className="review-text">
          "{review.review}"
        </p>

        <img
          src={review.image}
          alt={review.name}
          className="review-image"
        />

        <h3>{review.name}</h3>

        <span className="review-role">
          {review.role}
        </span>


        <div className="review-buttons">

          <button onClick={previousReview}>
            <FaChevronLeft />
          </button>

          <div className="review-dots">
            {reviews.map((_, index) => (
              <span
                key={index}
                className={
                  index === current
                    ? "dot active"
                    : "dot"
                }
                onClick={() => setCurrent(index)}
              ></span>
            ))}
          </div>

          <button onClick={nextReview}>
            <FaChevronRight />
          </button>

        </div>

      </div>

    </section>
  );
}

export default Reviews;