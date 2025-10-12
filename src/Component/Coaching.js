import React from 'react'
import { useSelector } from 'react-redux'

const Coaching = () => {
  const theme = useSelector((state) => state.theme.theme)

  return (
    <section className={`py-5 coaching-section ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
      <div className="container mb-5">
        <div className="row align-items-center">
          {/* --- 1st Row --- */}
          <div className="col-12 col-md-7 order-2 order-md-1" data-aos="fade-right">
            <h3 className="fw-bold mb-3 fs-4 fs-md-3 coaching-heading">
              AI Coaching for Aspiring Pilots <br />
              <span className="text-success">Ready to Level Up</span>
            </h3>
            <h6 className="coaching-category mb-2">
              Category: <span className="coaching-category-value">Education</span>
            </h6>
            <p className="coaching-description mt-3 fs-6 fs-md-5">
              Voice-activated GPT assistant that delivers personalized drone training
              recommendations based on your experience level, local regulations, and career goals.
              From hobbyist to commercial pilot certification, get instant guidance that adapts
              to your learning journey.
            </p>
          </div>
          <div className="col-12 col-md-5 text-center order-1 order-md-2 mb-4 mb-md-0" data-aos="fade-left">
            <img
              src="/DronePilot.webp"
              alt="AI Coaching for Pilots"
              className="img-fluid rounded coaching-image"
            />
          </div>
        </div>
      </div>

      <div className="container mb-5">
        <div className="row align-items-center">
          {/* --- 2nd Row --- */}
          <div className="col-12 col-md-5 text-center mb-4 mb-md-0" data-aos="fade-left">
            <img
              src="/psyphon.webp"
              alt="Procurement Copilot"
              className="img-fluid rounded coaching-image"
            />
          </div>
          <div className="col-12 col-md-7" data-aos="fade-right">
            <h3 className="fw-bold mb-3 fs-4 fs-md-3 coaching-heading">
              Procurement Copilot for Teams <br />
              <span className="text-success">Ready to Level Up</span>
            </h3>
            <h6 className="coaching-category mb-2">
              Category: <span className="coaching-category-value">Procurement</span>
            </h6>
            <p className="coaching-description mt-3 fs-6 fs-md-5">
              Intelligent RFP analysis platform that reads complex procurement documents like an expert
              consultant. Automatically flags compliance risks, highlights critical clauses, extracts key
              requirements, and provides instant answers to specification questions – saving procurement
              teams hours of manual review.
            </p>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="row align-items-center">
          {/* --- 3rd Row --- */}
          <div className="col-12 col-md-7 order-2 order-md-1" data-aos="fade-right">
            <h3 className="fw-bold mb-3 fs-4 fs-md-3 coaching-heading">
              AI Slides for Educators Who Teach, <br />
              <span className="text-success">Not Just Present</span>
            </h3>
            <h6 className="coaching-category mb-2">
              Category: <span className="coaching-category-value">Education</span>
            </h6>
            <p className="coaching-description mt-3 fs-6 fs-md-5">
              AI-powered presentation generator designed specifically for teachers and trainers. Input
              any topic and receive complete, classroom-ready slide decks with engaging visuals, speaker
              notes, interactive elements, and assessment questions – all aligned to educational
              standards and learning objectives.
            </p>
          </div>
          <div className="col-12 col-md-5 text-center order-1 order-md-2 mb-4 mb-md-0" data-aos="fade-left">
            <img
              src="/bh.webp"
              alt="AI Slides for Educators"
              className="img-fluid rounded coaching-image"
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        .coaching-section {
          transition: all 0.5s ease;
        }
        
        /* Dark Theme Styles */
        .coaching-section.dark-theme {
          background-color: #000000;
          color: #ffffff;
        }
        
        .dark-theme .coaching-heading {
          color: #ffffff;
        }
        
        .dark-theme .coaching-category {
          color: #6c757d;
        }
        
        .dark-theme .coaching-category-value {
          color: #ffffff;
        }
        
        .dark-theme .coaching-description {
          color: #e9ecef;
        }
        
        .dark-theme .coaching-image {
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        }
        
        /* Light Theme Styles */
        .coaching-section.light-theme {
          background-color: #ffffff;
          color: #000000;
        }
        
        .light-theme .coaching-heading {
          color: #000000;
        }
        
        .light-theme .coaching-category {
          color: #6c757d;
        }
        
        .light-theme .coaching-category-value {
          color: #000000;
        }
        
        .light-theme .coaching-description {
          color: #333333;
        }
        
        .light-theme .coaching-image {
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }
        
        /* Common Styles */
        .coaching-image {
          transition: all 0.3s ease;
        }
        
        .coaching-image:hover {
          transform: scale(1.02);
        }
        
        .dark-theme .coaching-image:hover {
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
        }
        
        .light-theme .coaching-image:hover {
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }
      `}</style>
    </section>
  )
}

export default Coaching