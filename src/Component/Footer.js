import React from "react";
import { useSelector } from "react-redux";
import "./App.css";

function Footer() {
  const theme = useSelector((state) => state.theme.theme);

  return (
    <>
      <footer className={`footer footer-section ${theme === 'dark' ? 'dark-theme' : 'light-theme'} pt-5`}>
        <div className="container">
          <div className="row align-items-center mb-5">
            {/* Logo + Tagline */}
            <div className="col-12 col-md-6 mb-4 mb-md-0">
              <h4 className="fw-bold text-success">
                <i className="bi bi-gear-fill me-2"></i> SeedInov.
              </h4>
              <p className="footer-tagline mt-2 mb-1 fw-semibold">
                Product, design and engineering for
              </p>
              <p className="footer-subtag mb-3">Business innovators</p>

              {/* Social Links */}
              <p className="footer-follow mb-1">Follow us:</p>
              <div className="d-flex gap-3">
                <a href="/" className="footer-social-link fs-5">
                  <i className="bi bi-instagram"></i>
                </a>
                <a href="/" className="footer-social-link fs-5">
                  <i className="bi bi-facebook"></i>
                </a>
                <a href="/" className="footer-social-link fs-5">
                  <i className="bi bi-linkedin"></i>
                </a>
              </div>
            </div>

            {/* Let's Talk Button */}
            <div className="col-12 col-md-6 text-md-end text-center mt-3 mt-md-0">
              <button className="btn btn-success px-4 py-2 rounded-pill fw-semibold">
                Let's Talk
              </button>
            </div>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter rounded d-flex flex-column flex-md-row justify-content-between align-items-center p-3 mb-4">
            <p className="footer-newsletter-text mb-3 mb-md-0 fw-semibold text-center text-md-start">
              Subscribe to our quarterly newsletter and <br className="d-none d-md-block" />
              resolve our latest insights
            </p>
            <div className="input-group newsletter-input w-100 w-md-auto">
              <input
                type="email"
                className="footer-input form-control border-0"
                placeholder="Your Email..."
              />
              <button className="btn btn-success">
                <i className="bi bi-send-fill"></i>
              </button>
            </div>
          </div>

          {/* Copyright */}
          <div className="footer-copyright text-center py-3">
            <small className="footer-copyright-text">
              Copyright © 2024 Seedinov Technologies | Powered by Seedinov
            </small>
          </div>
        </div>

        <style jsx>{`
          .footer-section {
            transition: all 0.5s ease;
          }
          
          /* Dark Theme Styles */
          .footer-section.dark-theme {
            background-color: #000000;
            color: #ffffff;
          }
          
          .dark-theme .footer-tagline,
          .dark-theme .footer-subtag,
          .dark-theme .footer-follow,
          .dark-theme .footer-copyright-text {
            color: #ffffff;
          }
          
          .dark-theme .footer-social-link {
            color: #ffffff;
          }
          
          .dark-theme .footer-social-link:hover {
            color: #00d084;
          }
          
          .dark-theme .footer-newsletter {
            border: 1px solid #198754;
            background: rgba(255, 255, 255, 0.05);
          }
          
          .dark-theme .footer-newsletter-text {
            color: #ffffff;
          }
          
          .dark-theme .footer-input {
            background-color: #1a1a1a;
            color: #ffffff;
            border: 1px solid #333333;
          }
          
          .dark-theme .footer-copyright {
            border-top: 1px solid #333333;
          }
          
          /* Light Theme Styles */
          .footer-section.light-theme {
            background-color: #f8f9fa;
            color: #000000;
          }
          
          .light-theme .footer-tagline,
          .light-theme .footer-subtag,
          .light-theme .footer-follow,
          .light-theme .footer-copyright-text {
            color: #000000;
          }
          
          .light-theme .footer-social-link {
            color: #000000;
          }
          
          .light-theme .footer-social-link:hover {
            color: #00d084;
          }
          
          .light-theme .footer-newsletter {
            border: 1px solid #198754;
            background: rgba(0, 0, 0, 0.03);
          }
          
          .light-theme .footer-newsletter-text {
            color: #000000;
          }
          
          .light-theme .footer-input {
            background-color: #ffffff;
            color: #000000;
            border: 1px solid #dee2e6;
          }
          
          .light-theme .footer-copyright {
            border-top: 1px solid #dee2e6;
          }
          
          /* Common Styles */
          .footer-input:focus {
            box-shadow: 0 0 0 0.2rem rgba(0, 208, 132, 0.25);
            border-color: #00d084;
          }
        `}</style>
      </footer>
    </>
  );
}

export default Footer;