import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";


function FAQPage() {

  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Who can donate blood?",
      answer:
        "Generally, healthy adults who meet the required age, weight, and health criteria can donate blood. Eligibility may vary depending on medical guidelines."
    },
    {
      question: "How often can I donate blood?",
      answer:
        "The recommended interval between blood donations depends on the type of donation and your health. A healthcare professional can guide you about the appropriate time."
    },
    {
      question: "How can I request blood?",
      answer:
        "You can use the Request Blood section on BloodBridge and provide the required information, including blood group, location, and contact details."
    },
    {
      question: "Is blood donation safe?",
      answer:
        "Yes. Blood donation is generally safe when performed by trained medical professionals using sterile, single-use equipment."
    },
    {
      question: "Can I donate blood during an emergency?",
      answer:
        "Yes, if you are eligible to donate and your blood group is required. BloodBridge helps connect eligible donors with people who need blood."
    },
    {
      question: "How do I register as a blood donor?",
      answer:
        "Click the Sign Up button and provide your basic information. Once registered, you can become part of the BloodBridge donor community."
    },
    {
      question: "Can I find nearby blood donors?",
      answer:
        "BloodBridge is designed to help connect blood donors and recipients based on blood group and location."
    },
    {
      question: "Does BloodBridge charge for blood donation?",
      answer:
        "No. Blood donation itself should always be voluntary and free. BloodBridge is designed to help people connect with donors during their time of need."
    }
  ];


  const toggleFAQ = (index) => {

    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }

  };


  return (
    <main className="faq-page">

      {/* Hero */}

      <section className="faq-hero">

        <span className="faq-badge">
          BLOODBRIDGE FAQS
        </span>

        <h1>
          Frequently Asked
          <span> Questions</span>
        </h1>

        <p>
          Find answers to common questions about blood donation,
          blood requests, and BloodBridge.
        </p>

      </section>


      {/* FAQ Section */}

      <section className="faq-section">

        <div className="faq-container">

          {faqs.map((faq, index) => (

            <div
              className={`faq-item ${
                openIndex === index ? "active" : ""
              }`}
              key={index}
            >

              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >

                <span>
                  {faq.question}
                </span>

                <FaChevronDown />

              </button>


              {openIndex === index && (

                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>

              )}

            </div>

          ))}

        </div>

      </section>


      {/* Bottom CTA */}

      <section className="faq-contact">

        <h2>
          Still Have Questions?
        </h2>

        <p>
          Can't find the answer you're looking for?
          Our team is here to help.
        </p>

        <button>
          Contact Us
        </button>

      </section>

    </main>
  );
}

export default FAQPage;