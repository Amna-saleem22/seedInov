import React from "react";
import { useSelector } from "react-redux";

const AISolutions = () => {
  const theme = useSelector((state) => state.theme.theme);
  
  const aiServices = [
    {
      id: 1,
      icon: "fas fa-robot",
      title: "Generative AI",
      description: "Ratingships your business with Seedhav's Generation AI, built to inspire original ideas and deliver leaders impacted content. Our AI adapts to your industry needs, boosting customer engagement, driving innovation, and inspiring you ahead of trends.",
      color: "#00ff88"
    },
    {
      id: 2,
      icon: "fas fa-brain",
      title: "Machine Learning",
      description: "Leverage Machine Learning with Seedhav to turn data into actionable insights. Our solutions employ patterns, predict outcomes, and optimize operations to drive smarter decisions. We build scalable, adaptable models tailored to your goals, empowering your business to thrive in a data-driven world.",
      color: "#0099ff"
    },
    {
      id: 3,
      icon: "fas fa-eye",
      title: "Computer Vision",
      description: "Discover new perspectives with Seedhav's advanced Computer Vision solutions. From object detection to image analysis, our technology empowers your business to interpret visual data accurately and efficiently. Enhance product quality, automatic tasks, and gain impactful, real-time insights with ease.",
      color: "#ff6b6b"
    },
    {
      id: 4,
      icon: "fas fa-cogs",
      title: "Artificial Intelligence",
      description: "Exercise your competitive edge with Seedhav's adaptive AI solutions that grow alongside your business. Our AI process everything from customer service automation to advanced analytics, optimizing expertise and adapting personalized user experience. Prepare your business to be responsive, future-ready, and equipped for a dynamic market.",
      color: "#ffd93d"
    }
  ];

  return (
    <div className={`ai-solutions-container ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
      <div className="container-wrapper">
        {/* Left Side Content */}
        <div className="left-side">
          <h1 className="main-heading">
            We Design Innovative Solutions, Revitalize Systems, And Deliver Exceptional Results Faster Than Industry Standards.
          </h1>
          
          <h2 className="sub-heading">Fuel Your Digital-First Idea</h2>
          <p className="expert-tag">With IGOD+ Transformation Experts</p>
          
          <hr className="divider" />
          
          <div className="additional-content">
            <p>
              Our comprehensive approach combines cutting-edge technology with industry expertise to transform your business operations and drive sustainable growth in the digital era.
            </p>
          </div>
        </div>
        
        {/* Right Side - AI Development Sections */}
        <div className="right-side">
          {aiServices.map(service => (
            <AIServiceCard
              key={service.id}
              icon={service.icon}
              title={service.title}
              description={service.description}
              color={service.color}
              theme={theme}
            />
          ))}
          
          {/* Theme-based Line at the end */}
          <div className={`theme-line ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}></div>
        </div>
      </div>

      <style jsx>{`
        .ai-solutions-container {
          line-height: 1.4;
          min-height: 100vh;
          overflow: hidden;
          padding: 20px;
          transition: all 0.5s ease;
        }
        
        /* Dark Theme Styles */
        .ai-solutions-container.dark-theme {
          background: linear-gradient(135deg, #0c0c0c 0%, #1a1a1a 100%);
          color: #ffffff;
        }
        
        /* Light Theme Styles */
        .ai-solutions-container.light-theme {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          color: #000000;
        }
        
        .container-wrapper {
          max-width: 1100px;
          margin: 0 auto;
          padding: 20px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
          align-items: start;
          height: 95vh;
          max-height: 700px;
        }
        
        /* Left Side Styles */
        .left-side {
          padding-right: 25px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          height: 100%;
        }
        
        .main-heading {
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 15px;
          line-height: 1.2;
          transition: color 0.5s ease;
        }
        
        .dark-theme .main-heading {
          color: #ffffff;
        }
        
        .light-theme .main-heading {
          color: #000000;
        }
        
        .sub-heading {
          font-size: 1.2rem;
          color: #00ff88;
          margin-bottom: 12px;
          font-weight: 600;
        }
        
        .expert-tag {
          font-size: 0.9rem;
          margin-bottom: 20px;
          transition: color 0.5s ease;
        }
        
        .dark-theme .expert-tag {
          color: #cccccc;
        }
        
        .light-theme .expert-tag {
          color: #6c757d;
        }
        
        .divider {
          width: 60px;
          height: 2px;
          background: linear-gradient(90deg, #00ff88, #0099ff);
          margin: 20px 0;
          border: none;
        }
        
        /* Right Side Styles */
        .right-side {
          display: flex;
          flex-direction: column;
          gap: 12px;
          height: 100%;
          justify-content: center;
        }
        
        .additional-content p {
          font-size: 0.8rem;
          line-height: 1.4;
          transition: color 0.5s ease;
        }
        
        .dark-theme .additional-content p {
          color: #cccccc;
        }
        
        .light-theme .additional-content p {
          color: #6c757d;
        }
        
        .theme-line {
          width: 100%;
          height: 1px;
          margin-top: 15px;
          transition: all 0.5s ease;
        }
        
        .dark-theme .theme-line {
          background: #ffffff;
          opacity: 0.2;
        }
        
        .light-theme .theme-line {
          background: #000000;
          opacity: 0.1;
        }
        
        /* Responsive Design */
        @media (max-width: 1024px) {
          .container-wrapper {
            grid-template-columns: 1fr;
            gap: 25px;
            max-height: none;
            height: auto;
            overflow-y: auto;
          }
          
          .left-side {
            padding-right: 0;
            text-align: center;
            height: auto;
          }
          
          .divider {
            margin: 15px auto;
          }
          
          .right-side {
            height: auto;
          }
        }
        
        @media (max-width: 768px) {
          .ai-solutions-container {
            padding: 15px;
          }
          
          .container-wrapper {
            padding: 15px;
          }
          
          .main-heading {
            font-size: 1.5rem;
          }
          
          .sub-heading {
            font-size: 1.1rem;
          }
        }
        
        @media (max-width: 480px) {
          .main-heading {
            font-size: 1.3rem;
            margin-bottom: 10px;
            line-height: 1.1;
            text-align: center;
            padding: 0 10px;
            font-weight: 600;
            letter-spacing: -0.5px;
          }
          
          .sub-heading {
            font-size: 1rem;
            text-align: center;
          }
          
          .expert-tag {
            font-size: 0.8rem;
            text-align: center;
          }
        }
      `}</style>
    </div>
  );
};

// AI Service Card Component with Theme Support
const AIServiceCard = ({ icon, title, description, color, theme }) => {
  return (
    <div className={`ai-service-card ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
      <h3 className="ai-title">
        <i className={icon}></i>
        {title}
      </h3>
      <p className="ai-description">
        {description.split('Seedhav').map((part, index, array) => 
          index === array.length - 1 ? part : 
          <React.Fragment key={index}>
            {part}<span className="highlight">Seedhav</span>
          </React.Fragment>
        )}
      </p>

      <style jsx>{`
        .ai-service-card {
          border-radius: 8px;
          padding: 15px;
          border-left: 3px solid ${color};
          transition: all 0.3s ease;
          position: relative;
          height: fit-content;
          min-height: 80px;
          max-height: 120px;
          overflow: hidden;
          cursor: pointer;
        }
        
        /* Dark Theme Card */
        .dark-theme.ai-service-card {
          background: rgba(255, 255, 255, 0.05);
        }
        
        /* Light Theme Card */
        .light-theme.ai-service-card {
          background: rgba(0, 0, 0, 0.03);
          border: 1px solid #e9ecef;
        }
        
        .ai-service-card:hover {
          transform: translateY(-2px);
          max-height: 200px;
        }
        
        .dark-theme.ai-service-card:hover {
          box-shadow: 0 4px 12px rgba(0, 255, 136, 0.15);
        }
        
        .light-theme.ai-service-card:hover {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .ai-title {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 8px;
          color: ${color};
          display: flex;
          align-items: center;
          gap: 6px;
        }
        
        .ai-title i {
          font-size: 0.9rem;
          width: 16px;
        }
        
        .ai-description {
          font-size: 0.75rem;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          transition: color 0.5s ease;
        }
        
        .dark-theme .ai-description {
          color: #e0e0e0;
        }
        
        .light-theme .ai-description {
          color: #6c757d;
        }
        
        .ai-service-card:hover .ai-description {
          -webkit-line-clamp: 6;
        }
        
        .highlight {
          color: #00ff88;
          font-weight: 600;
        }
        
        @media (max-width: 1024px) {
          .ai-service-card {
            max-height: 100px;
          }
          
          .ai-service-card:hover {
            max-height: 180px;
          }
        }
        
        @media (max-width: 768px) {
          .ai-service-card {
            padding: 12px;
            max-height: 90px;
          }
          
          .ai-title {
            font-size: 1rem;
          }
        }
        
        @media (max-width: 480px) {
          .ai-service-card {
            padding: 10px;
            max-height: 85px;
          }
          
          .ai-title {
            font-size: 0.9rem;
          }
          
          .ai-description {
            font-size: 0.7rem;
          }
        }
      `}</style>
    </div>
  );
};

export default AISolutions;