import React from "react";
import "./App.css";

function Services() {
  return (
    <>
    
    
      <section className="services-section">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-12">
              {/* Heading */}
              <div className="service-heading">
                <span className="text-success">OUR CORE SERVICES</span>
              </div>

              {/* Subheading */}
              <h2 className="service-subheading fs-3 fs-md-2">
                Explore the realm of AI-Driven Digital Solutions <br className="d-none d-md-block" />
                and Transformation Services
              </h2>

              {/* Description */}
              <p className="service-description fs-6 fs-md-5">
                <span className="text-success fw-semibold">Your business</span> needs technology that adapts and
                anticipates change, not just reacts. We partner with you to imagine,
                design, build.
              </p>
            </div>
          </div>

          {/* Services Sequential Boxes */}
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8 col-md-10">
              {/* Service 1: AI Development And Consulting */}
              <div className="service-card">
                <h4 className="service-title">AI Development And Consulting</h4>
                <p className="service-text">
                  Harness the power of AI with tailored solutions in machine learning,
                  natural language processing, and computer vision. Empower your
                  business with innovative, data-driven technologies.
                </p>
              </div>

              {/* Service 2: IT Outsourcing and Staff Augmentation */}
              <div className="service-card">
                <h4 className="service-title">IT Outsourcing and Staff Augmentation</h4>
                <p className="service-text">
                  Access specialized talent and scale your team with our IT
                  outsourcing solutions. Enhance your capabilities with our staff
                  augmentation services.
                </p>
              </div>

              {/* Service 3: SaaS Development */}
              <div className="service-card">
                <h4 className="service-title">SaaS Development</h4>
                <p className="service-text">
                  Unlock the potential of cloud-based solutions with custom SaaS
                  development tailored to your business needs. Streamline operations,
                  enhance scalability, and deliver exceptional user experiences.
                </p>
              </div>

              {/* Service 4: DevOps */}
              <div className="service-card">
                <h4 className="service-title">DevOps</h4>
                <p className="service-text">
                  Streamline your development and operations with seamless interaction
                  and automation. Enhance collaboration, accelerate delivery, and
                  improve reliability.
                </p>
              </div>

              {/* Service 5: Generative AI Services */}
              <div className="service-card">
                <h4 className="service-title">Generative AI Services</h4>
                <p className="service-text">
                  Leverage cutting-edge generative AI for content creation and design
                  automation. Deliver smarter, faster, and more creative solutions to
                  meet your business needs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
