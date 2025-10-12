import React from "react";
import { useSelector } from "react-redux";

const ClientDashboard = () => {
  const theme = useSelector((state) => state.theme.theme);
  
  const statsData = [
    {
      id: 1,
      number: "100+",
      title: "Served Client's Access the Globe",
      description: "We've partnered with clients worldwide, delivering customized AI and tech solutions."
    },
    {
      id: 2,
      number: "20+",
      title: "Projects Built and Deployed",
      description: "Successfully completed and deployed over 20 projects, ensuring quality and satisfaction."
    },
    {
      id: 3,
      number: "15+",
      title: "Team Members and Advisors",
      description: "Experienced team committed to helping clients achieve their goals with tailored support."
    },
    {
      id: 4,
      number: "5+",
      title: "Years of Excellence",
      description: "Dedication and expertise driving consistent success and growth for businesses."
    }
  ];

  return (
    <div className={`client-dashboard-container ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
      <div className="dashboard-wrapper">
        {/* Left Side - Image */}
        <div className="left-side">
          <div className="image-placeholder">
            <img src="map-labels.webp" alt="World Map" />
          </div>
        </div>
        
        {/* Right Side - Stats */}
        <div className="right-side">
          {/* Header Section */}
          <section className="header-section">
            <h1 className="main-title">OUR VALUABLE CLIENTS</h1>
            <h2 className="dashboard-title">Client Success Dashboard</h2>
          </section>
          
          {/* Stats Grid - 2x2 Layout */}
          <section className="stats-grid">
            {statsData.map(stat => (
              <StatCard
                key={stat.id}
                number={stat.number}
                title={stat.title}
                description={stat.description}
                theme={theme}
              />
            ))}
          </section>
          
          {/* Restore Button */}
          <button className={`restore-button ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
            Restore
          </button>
        </div>
      </div>

      <style jsx>{`
        .client-dashboard-container {
          line-height: 1.5;
          min-height: 100vh;
          overflow: hidden;
          padding: 20px;
          transition: all 0.5s ease;
        }
        
        /* Dark Theme Styles */
        .client-dashboard-container.dark-theme {
          background: #0a0a0a;
          color: #ffffff;
        }
        
        /* Light Theme Styles */
        .client-dashboard-container.light-theme {
          background: #ffffff;
          color: #000000;
        }
        
        .dashboard-wrapper {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          align-items: center;
          height: 95vh;
          max-height: 700px;
        }
        
        /* Left Side - Image */
        .left-side {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100%;
        }
        
        .image-placeholder {
          width: 90%;
          height: 350px;
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px dashed;
          transition: all 0.5s ease;
        }
        
        .dark-theme .image-placeholder {
          background: linear-gradient(135deg, #1a1a1a, #2a2a2a);
          border-color: #333;
        }
        
        .light-theme .image-placeholder {
          background: linear-gradient(135deg, #f8f9fa, #e9ecef);
          border-color: #dee2e6;
        }
        
        .image-placeholder img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 13px;
        }
        
        /* Right Side - Stats */
        .right-side {
          padding-left: 10px;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        
        .header-section {
          margin-bottom: 25px;
        }
        
        .main-title {
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 10px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          transition: color 0.5s ease;
        }
        
        .dark-theme .main-title {
          color: #ffffff;
        }
        
        .light-theme .main-title {
          color: #000000;
        }
        
        .dashboard-title {
          font-size: 1.2rem;
          color: #00ff88;
          font-weight: 600;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin-bottom: 20px;
        }
        
        .restore-button {
          display: inline-block;
          color: #000000;
          padding: 10px 25px;
          border-radius: 20px;
          text-decoration: none;
          font-weight: 600;
          font-size: 0.9rem;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-top: 15px;
        }
        
        .dark-theme .restore-button {
          background: linear-gradient(135deg, #00ff88, #0099ff);
        }
        
        .light-theme .restore-button {
          background: linear-gradient(135deg, #00d084, #007bff);
        }
        
        .restore-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0, 255, 136, 0.3);
        }
        
        /* Responsive Design */
        @media (max-width: 1024px) {
          .dashboard-wrapper {
            grid-template-columns: 1fr;
            gap: 30px;
            height: auto;
            max-height: none;
          }
          
          .left-side {
            height: 250px;
          }
          
          .right-side {
            padding-left: 0;
          }
          
          .image-placeholder {
            height: 250px;
            width: 80%;
          }
        }
        
        @media (max-width: 768px) {
          .client-dashboard-container {
            padding: 15px;
          }
          
          .dashboard-wrapper {
            gap: 25px;
          }
          
          .main-title {
            font-size: 1.5rem;
          }
          
          .dashboard-title {
            font-size: 1.1rem;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }
        }
        
        @media (max-width: 480px) {
          .client-dashboard-container {
            padding: 10px;
          }
          
          .main-title {
            font-size: 1.3rem;
          }
          
          .dashboard-title {
            font-size: 1rem;
          }
          
          .image-placeholder {
            height: 200px;
          }
          
          .restore-button {
            padding: 8px 20px;
            font-size: 0.8rem;
          }
        }
      `}</style>
    </div>
  );
};

// Stat Card Component with Theme Support
const StatCard = ({ number, title, description, theme }) => {
  return (
    <div className={`stat-card ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
      <div className="stat-number">{number}</div>
      <h3 className="stat-title">{title}</h3>
      <p className="stat-description">{description}</p>

      <style jsx>{`
        .stat-card {
          border-radius: 10px;
          padding: 20px;
          border-left: 3px solid #00ff88;
          transition: all 0.3s ease;
          min-height: 120px;
        }
        
        .dark-theme.stat-card {
          background: rgba(255, 255, 255, 0.03);
        }
        
        .light-theme.stat-card {
          background: rgba(0, 0, 0, 0.03);
          border: 1px solid #e9ecef;
        }
        
        .stat-card:hover {
          transform: translateY(-2px);
        }
        
        .dark-theme.stat-card:hover {
          background: rgba(255, 255, 255, 0.05);
        }
        
        .light-theme.stat-card:hover {
          background: rgba(0, 0, 0, 0.05);
        }
        
        .stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: #00ff88;
          margin-bottom: 5px;
          line-height: 1;
        }
        
        .stat-title {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 8px;
          transition: color 0.5s ease;
        }
        
        .dark-theme .stat-title {
          color: #ffffff;
        }
        
        .light-theme .stat-title {
          color: #000000;
        }
        
        .stat-description {
          font-size: 0.8rem;
          line-height: 1.4;
          transition: color 0.5s ease;
        }
        
        .dark-theme .stat-description {
          color: #cccccc;
        }
        
        .light-theme .stat-description {
          color: #6c757d;
        }
        
        @media (max-width: 768px) {
          .stat-card {
            padding: 15px;
            min-height: 110px;
          }
          
          .stat-number {
            font-size: 1.8rem;
          }
          
          .stat-title {
            font-size: 0.9rem;
          }
          
          .stat-description {
            fontSize: 0.75rem;
          }
        }
        
        @media (max-width: 480px) {
          .stat-card {
            padding: 12px;
            min-height: 100px;
          }
          
          .stat-number {
            font-size: 1.6rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ClientDashboard;