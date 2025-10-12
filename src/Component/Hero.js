import React from "react";
import { useSelector } from "react-redux";
import "./App.css";

function Hero() {
  const theme = useSelector((state) => state.theme.theme);

  return (
    <section className={`hero-section ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
      <div className="flex-grow-1 d-flex align-items-center justify-content-center text-center my-5">
        <div className="container px-3">
          <p className="text-success fw-bold mb-2">LET'S GET REAL</p>
          <h1 className={`fw-bold display-5 display-md-4 display-lg-3 ${
            theme === 'dark' ? 'text-white' : 'text-dark'
          }`}>
            Go From AI-Ready to <br className="d-none d-md-block" />
            AI-Powered With <span className="text-success">SeedInov</span>
          </h1>
          <p className={`mt-3 fs-5 mx-auto ${
            theme === 'dark' ? 'text-light' : 'text-dark'
          }`} style={{ maxWidth: "800px" }}>
            Equip your business with technology that doesn't just keep up—it leads the way.
            At SeedInov, we team up with you to envision, design, and develop complex AI solutions
            that respond intelligently to evolving market demands, setting you apart from conventional tech.
            Let' start your journey to a future where you are not just AI-ready; but AI-powered.
          </p>

          <button className="btn btn-success mt-4 px-4 py-2 rounded-pill">
            Checkout AI Readiness of your business <i className="bi bi-plus-lg"></i>
          </button>
        </div>
      </div>

      <div className="text-center mb-5">
        <span className="text-success fs-4">|||</span>
      </div>
    </section>
  );
}

export default Hero;