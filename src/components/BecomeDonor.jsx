import { useState } from "react";


function BecomeDonor() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bloodGroup: "",
    city: "",
    age: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.bloodGroup ||
      !formData.city ||
      !formData.age
    ) {
      alert("Please fill in all fields.");
      return;
    }

    if (!formData.email.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      bloodGroup: "",
      city: "",
      age: ""
    });

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section className="become-donor">

      <div className="donor-header">

        <span>MAKE A DIFFERENCE</span>

        <h2>
          Become a <strong>Blood Donor</strong>
        </h2>

        <p>
          Register yourself as a donor and help someone
          when they need blood the most.
        </p>

      </div>


      <div className="donor-form-container">

        <form onSubmit={handleSubmit}>

          <div className="donor-form-row">

            <div className="donor-form-group">
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>


            <div className="donor-form-group">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

          </div>


          <div className="donor-form-row">

            <div className="donor-form-group">
              <label>Phone Number</label>

              <input
                type="tel"
                name="phone"
                placeholder="+92 300 1234567"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>


            <div className="donor-form-group">
              <label>Blood Group</label>

              <select
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
              >
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>

          </div>


          <div className="donor-form-row">

            <div className="donor-form-group">
              <label>City</label>

              <input
                type="text"
                name="city"
                placeholder="e.g. Lahore"
                value={formData.city}
                onChange={handleChange}
              />
            </div>


            <div className="donor-form-group">
              <label>Age</label>

              <input
                type="number"
                name="age"
                placeholder="Enter your age"
                min="18"
                max="60"
                value={formData.age}
                onChange={handleChange}
              />
            </div>

          </div>


          <button
            type="submit"
            className="donor-submit"
          >
            Register as a Donor
          </button>


          {submitted && (
            <p className="donor-success">
              ✓ Thank you! You have successfully registered as a donor.
            </p>
          )}

        </form>

      </div>

    </section>
  );
}

export default BecomeDonor;