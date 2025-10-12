import React from "react";


const CoreServices = () => {
  const services = [
    {
      id: 1,
      icon: "fas fa-brain",
      title: "AI Development And Consulting",
      description: "Harness the power of AI with tailored solutions in machine learning, natural language processing, and computer vision. Empower your business with innovative, data-driven technologies."
    },
    {
      id: 2,
      icon: "fas fa-cloud",
      title: "SaaS Development",
      description: "Unlock the paths of AI cloud-based solutions with custom SaaS development tailored to your business needs. Share these operations, amongst scalability, and deliver exceptional user experiences with secure, high-performance platforms."
    },
    {
      id: 3,
      icon: "fas fa-robot",
      title: "Generative AI Services",
      description: "Leverage outings edge generative AI for content creation and design automation. Deliver smarter, faster, and more creative solutions to meet your business needs."
    },
    {
      id: 4,
      icon: "fas fa-users",
      title: "IT Outsourcing and Staff Augmentation",
      description: "Accelerate your projects with dedicated development teams and managed IT services. Board your technical expertise while optimizing costs and resources."
    },
    {
      id: 5,
      icon: "fas fa-cogs",
      title: "DevOps",
      description: "Streamlines your development and operations with seamless integration and automation. Extenses efficiency, enables continuous delivery, and drive faster innovation."
    }
  ];

  return (
    <div className="services-container">
      {/* Header Section */}
      <div className="section-header">
        <h6 className="main-title">OUR CORE SERVICES</h6>
        <p className="subtitle">
          Explore the realm of AI-Driven Digital Solutions and <span>Transformation</span> Services
        </p>
        <p className="intro-text">
          Your business needs technology that adapts and anticipates change, not just reacts. 
          We partner with you to imagine, design, build.
        </p>
      </div>
      
      {/* Services Grid */}
      <div className="services-grid">
        {services.map(service => (
          <div key={service.id} className="service-box">
            <div className="service-icon">
              <i className={service.icon}></i>
            </div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-description">{service.description}</p>
          </div>
        ))}
      </div>

      <style jsx>{`
        .services-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 30px 15px;
          background-color: #000000;
          color: #ffffff;
          font-family: 'Arial', sans-serif;
          min-height: 100vh;
        }
        
        .section-header {
          text-align: center;
          margin-bottom: 40px;
        }
        
        .main-title {
          font-size: 14px;
          font-weight: bold;
          margin-bottom: 15px;
          color: #00ff00;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        .subtitle {
          font-size: 16px;
          color: #cccccc;
          margin-bottom: 20px;
          line-height: 1.5;
        }
        
        .subtitle span {
          color: #00ff00;
        }
        
        .intro-text {
          font-size: 14px;
          color: #999999;
          max-width: 700px;
          margin: 0 auto;
          line-height: 1.5;
        }
        
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          margin-top: 30px;
        }
        
        .service-box {
          background: #111111;
          border: 1px solid #333333;
          border-radius: 6px;
          padding: 20px;
          transition: all 0.3s ease;
          height: 100%;
          cursor: pointer;
        }
        
        .service-box:hover {
          border-color: #00ff00;
          transform: translateY(-3px);
        }
        
        .service-icon {
          width: 40px;
          height: 40px;
          background: #222222;
          border-radius: 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 15px;
          font-size: 16px;
          color: #ffffff;
          border: 1px solid #333333;
        }
        
        .service-box:hover .service-icon {
          border-color: #00ff00;
        }
        
        .service-title {
          font-size: 16px;
          font-weight: bold;
          margin-bottom: 12px;
          color: #ffffff;
          line-height: 1.3;
        }
        
        .service-description {
          font-size: 13px;
          color: #bbbbbb;
          line-height: 1.4;
        }
        
        /* Responsive Design */
        @media (max-width: 992px) {
          .services-grid {
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 18px;
          }
        }
        
        @media (max-width: 768px) {
          .services-container {
            padding: 20px 10px;
          }
          
          .section-header {
            margin-bottom: 30px;
          }
          
          .main-title {
            font-size: 13px;
          }
          
          .subtitle {
            font-size: 15px;
          }
          
          .services-grid {
            grid-template-columns: 1fr;
            gap: 15px;
            margin-top: 25px;
          }
          
          .service-box {
            padding: 18px;
          }
        }
        
        @media (max-width: 480px) {
          .services-container {
            padding: 15px 8px;
          }
          
          .main-title {
            font-size: 12px;
          }
          
          .subtitle {
            font-size: 14px;
          }
          
          .intro-text {
            font-size: 13px;
          }
          
          .service-box {
            padding: 15px;
          }
          
          .service-title {
            font-size: 15px;
          }
          
          .service-description {
            font-size: 12px;
          }
          
          .service-icon {
            width: 35px;
            height: 35px;
            font-size: 14px;
          }
        }
        
        @media (max-width: 360px) {
          .services-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }
          
          .service-box {
            padding: 12px;
          }
        }
      `}</style>
    </div>
  );
};

export default CoreServices;