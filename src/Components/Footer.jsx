import React from "react";
import "../Style/Footer.css";

function Footer() {
  return (
    <>
      {/* BEGIN PRE-FOOTER */}
      <div className="pre-footer">
        <div className="container">
          {/* Callback Form Row */}
          <div className="callback-row">
            <form className="callback-form">
              <label className="callback-title">Get Into Touch</label>
              <input type="text" placeholder="Enter Your Name" />
              <input type="text" placeholder="Enter Your Mobile" />
              <input type="text" placeholder="Enter Your City" />
              <button type="submit" className="submit-btn">
                Submit
              </button>
            </form>
          </div>

          <hr className="footer-divider" />

          <div className="footer-grid">
            {/* About Us */}
            <div className="footer-col">
              <h2>About us</h2>
              <p>
                Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed
                diam sit nonummy nibh euismod tincidunt ut laoreet dolore magna
                aliquarm erat sit volutpat.
              </p>
              <p>
                Duis autem vel eum iriure dolor vulputate velit esse molestie at
                dolore.
              </p>
            </div>

            {/* Information */}
            <div className="footer-col">
              <h2>Information</h2>
              <ul>
                <li><a href="#">Delivery Information</a></li>
                <li><a href="#">Customer Service</a></li>
                <li><a href="#">Order Tracking</a></li>
                <li><a href="#">Shipping & Returns</a></li>
                <li><a href="contacts.html">Contact Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Payment Methods</a></li>
              </ul>
            </div>

            {/* Policies */}
            <div className="footer-col">
              <h2>Policies</h2>
              <ul>
                <li><a href="#">Terms of Services</a></li>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="contacts.html">Damage Policy</a></li>
              </ul>
            </div>

            {/* Contacts */}
            <div className="footer-col">
              <h2>Our Contacts</h2>
              <address>
                35, abcd, abcd <br />
                Bangalore <br />
                Phone: 300 323 3456 <br />
                Fax: 300 323 56 <br />
                Email: <a href="mailto:info@myactive.com">info@myactive.com</a> <br />
                Skype: <a href="skype:active">@ctive</a>
              </address>
            </div>
          </div>
        </div>
      </div>
      {/* END PRE-FOOTER */}

      {/* BEGIN FOOTER */}
      <div className="footer">
        <div className="container footer-bottom">
          <p>2025 © my@ctive. ALL Rights Reserved.</p>
        </div>
      </div>
      {/* END FOOTER */}
    </>
  );
}

export default Footer;