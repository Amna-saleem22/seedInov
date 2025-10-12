import React from "react";

function About() {
  return (
  <>
  
      <section className="about-section py-5" id="about">
        <div className="container">
          <div className="row align-items-center">
            {/* Image with Zoom-in Effect */}
            <div
              className="col-12 col-md-6 text-center mb-4 mb-md-0"
              data-aos="zoom-in"
              data-aos-duration="1200"
            >
              <div className="about-img-wrapper">
                <img
                  src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=800"
                  alt="About Us"
                  className="img-fluid rounded shadow about-img"
                />
              </div>
            </div>

            {/* Text Content with Fade-up */}
            <div
              className="col-12 col-md-6"
              data-aos="fade-up"
              data-aos-duration="1200"
            >
              <h2 className="about-title mb-3 fs-3 fs-md-2">
                <span className="typing">About Us</span>
              </h2>
              <p className="about-text">
                We are passionate innovators dedicated to building modern, 
                responsive, and intelligent web solutions. Our team works 
                with the latest technologies to deliver scalable products 
                that transform businesses into digital powerhouses.
              </p>
              <p className="about-text">
                With expertise in frontend, backend, and AI integration, 
                we focus on delivering impactful user experiences that 
                engage and inspire.
              </p>
              <button className="custom-btn mt-3">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

  </>
  );
}

export default About;
