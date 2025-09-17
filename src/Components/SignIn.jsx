import React, { useState } from "react";
import "../Style/SignIn.css";

const AuthPage = () => {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>{isSignUp ? "Create Account" : "Sign In"}</h2>
        <p>
          {isSignUp
            ? "Fill in the details below to create your account"
            : "Sign in with your registered mobile number"}
        </p>

        {isSignUp ? (
          <>
            <input type="text" className="auth-input" placeholder="Full Name" />
            <input type="email" className="auth-input" placeholder="Email Address" />
            <input type="text" className="auth-input" placeholder="Mobile Number" />
            <input type="password" className="auth-input" placeholder="Password" />
            <button className="auth-btn">Sign Up</button>
            <p>
              Already have an account?{" "}
              <span className="auth-link" onClick={() => setIsSignUp(false)}>
                Sign In
              </span>
            </p>
          </>
        ) : (
          <>
            <input
              type="text"
              className="auth-input"
              placeholder="Enter your mobile number"
            />
            <button className="auth-btn">Verify Mobile Number</button>
            <p>
              Don’t have an account?{" "}
              <span className="auth-link" onClick={() => setIsSignUp(true)}>
                Sign Up here
              </span>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
