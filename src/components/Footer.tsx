import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer>
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4 mb-lg-0 pe-lg-5">
            <img src="https://placehold.co/150x50/f4f8fc/0a1c3c?text=eGov+Logo" alt="eGov Logo" className="footer-logo" />
            <p className="text-muted mb-4 mt-3">20 years of ensuring sustainable, scalable, and equitable public service delivery for everyone.</p>
            <div className="d-flex gap-3">
              <a href="#" className="text-muted fs-4"><i className="fab fa-facebook"></i></a>
              <a href="#" className="text-muted fs-4"><i className="fab fa-twitter"></i></a>
              <a href="#" className="text-muted fs-4"><i className="fab fa-linkedin"></i></a>
              <a href="#" className="text-muted fs-4"><i className="fab fa-youtube"></i></a>
            </div>
          </div>

          <div className="col-sm-6 col-lg-2 mb-4">
            <h5 className="fw-bold mb-3">Useful Links</h5>
            <ul className="footer-links">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Projects</a></li>
              <li><a href="#">Who We Are</a></li>
            </ul>
          </div>

          <div className="col-sm-6 col-lg-2 mb-4">
            <h5 className="fw-bold mb-3 opacity-0 d-none d-sm-block">.</h5>
            <ul className="footer-links">
              <li><a href="#">Our Network</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>

          <div className="col-lg-4 mb-4">
            <h5 className="fw-bold mb-3">Subscribe Now</h5>
            <p className="text-muted mb-3">Don't miss our latest updates. Subscribe to our newsletter.</p>
            <form className="subscribe-form">
              <div className="input-group mb-3">
                <input type="email" className="form-control" placeholder="Enter your email" aria-label="Enter your email" aria-describedby="button-addon2" />
                <button className="btn" type="button" id="button-addon2"><i className="fas fa-arrow-right"></i></button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="footer-bottom mt-5">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
          <p className="mb-0">© 2026 eGov Foundation Clone. All rights reserved.</p>
          <div className="mt-2 mt-md-0 d-flex gap-3">
            <a href="#" className="text-white text-decoration-none">Privacy Policy</a>
            <a href="#" className="text-white text-decoration-none">Terms and Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
