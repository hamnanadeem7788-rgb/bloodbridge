import { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";


function LoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    alert("Login successful!");

    setEmail("");
    setPassword("");
  };

  return (
    <main className="login-page">

      <div className="login-box">

        <div className="login-header">

          <div className="login-icon">
            🩸
          </div>

          <h1>
            Welcome to <span>BloodBridge</span>
          </h1>

          <p>
            Login to continue helping save lives.
          </p>

        </div>


        <form onSubmit={handleSubmit}>

          <div className="login-group">

            <label>Email Address</label>

            <div className="login-input">

              <FaEnvelope />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

            </div>

          </div>


          <div className="login-group">

            <label>Password</label>

            <div className="login-input">

              <FaLock />

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

            </div>

          </div>


          <button
            type="submit"
            className="login-submit"
          >
            Login
          </button>

        </form>


        <p className="signup-text">
          Don't have an account?
          <span> Sign Up</span>
        </p>

      </div>

    </main>
  );
}

export default LoginPage;