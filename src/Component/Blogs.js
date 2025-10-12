import React from "react";
import { useSelector } from "react-redux";

const Blogs = () => {
  const theme = useSelector((state) => state.theme.theme);

  return (
    <div className={`blogs-container ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>
      <div className="container-wrapper">
        {/* Left Side */}
        <div className="left-side">
          <h1 className="main-title">
            Our <span style={{ color: "#00ff88" }}>Blogs</span>
          </h1>
          <p className="subtitle">
            A learning hub to provide you with extensive knowledge!
          </p>
          <button className="ai-button">
            Checkout AI Readiness of your business
            <i className="fas fa-plus"></i>
          </button>
          <hr className="divider" />
        </div>

        {/* Right Side */}
        <div className="right-side">
          <div className="blog-card">
            <div className="blog-image">
              <img src="blog.png" alt="Blog" />
            </div>
            <div className="blog-content">
              <h2>
                Revolutionizing Workflows with Real-Time Voice Agents: Solving
                Real Problems, One Conversation at a Time.
              </h2>
              <div className="meta">
                <p className="author">Mohib Uddin</p>
                <p className="date">May 22, 2001</p>
              </div>
            </div>
          </div>
        </div>
        <div>
            <h1 style={{alignItems:"center"}}>Explore Our Blogs</h1>
    <p class="subtitle">A blog created with Love for Seedinov</p>
  <div className="right-side">
          <div className="blog-card">
            <div className="blog-image">
              <img src="blog.png" alt="Blog" />
            </div>
            <div className="blog-content">
              <h2>
                Revolutionizing Workflows with Real-Time Voice Agents: Solving
                Real Problems, One Conversation at a Time.
              </h2>
              <div className="meta">
                <p className="author">Mohib Uddin</p>
                <p className="date">May 22, 2001</p>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* CSS */}
      <style jsx>{`
        .blogs-container {
          line-height: 1.6;
          min-height: 100vh;
          padding: 40px 60px;
          position: relative;
          transition: all 0.5s ease;
        }

        /* Dark Theme Styles */
        .blogs-container.dark-theme {
          background-color: #0a0a0a;
          color: #ffffff;
        }

        .blogs-container.dark-theme::before {
          content: "";
          position: absolute;
          top: 50%;
          left: 50%;
          width: 700px;
          height: 700px;
          transform: translate(-50%, -50%);
          background: radial-gradient(
            circle,
            rgba(0, 255, 136, 0.25) 0%,
            rgba(0, 153, 255, 0.08) 60%,
            transparent 100%
          );
          z-index: 0;
          filter: blur(80px);
          border-radius: 50%;
        }

        /* Light Theme Styles */
        .blogs-container.light-theme {
          background-color: #ffffff;
          color: #000000;
        }

        .blogs-container.light-theme::before {
          content: "";
          position: absolute;
          top: 50%;
          left: 50%;
          width: 700px;
          height: 700px;
          transform: translate(-50%, -50%);
          background: radial-gradient(
            circle,
            rgba(0, 255, 136, 0.15) 0%,
            rgba(0, 153, 255, 0.05) 60%,
            transparent 100%
          );
          z-index: 0;
          filter: blur(80px);
          border-radius: 50%;
        }

        .container-wrapper {
          position: relative;
          z-index: 1;
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          align-items: flex-start;
        }

        /* Left Side */
        .left-side {
          padding-top: 60px;
          padding-bottom: 60px;
          margin-left: 20px;
        }

        .main-title {
          font-size: 2.8rem;
          font-weight: 800;
          margin-top: 20px;
          color: #ffffff;
          display: inline-block;
          padding: 10px 20px;
          border-radius: 8px;
        }

        .light-theme .main-title {
          color: #000000;
        }

        .subtitle {
          font-size: 1.2rem;
          color: #cccccc;
          margin-bottom: 20px;
        }

        .light-theme .subtitle {
          color: #666666;
        }

        .ai-button {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: rgba(0, 0, 0, 0.8);
          color: #bbbbbb;
          padding: 12px 28px;
          border-radius: 25px;
          font-weight: 600;
          font-size: 1rem;
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: 60px;
          margin-bottom: 40px;
        }

        .light-theme .ai-button {
          background: rgba(0, 0, 0, 0.1);
          color: #333333;
        }

        .ai-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 255, 136, 0.3);
        }

        .divider {
          width: 120px;
          height: 3px;
          background: linear-gradient(90deg, #00ff88, #0099ff);
          margin: 30px 0;
          border: none;
        }

        /* Right Side */
        .right-side {
          display: grid;
          grid-template-columns: 1fr;
          gap: 25px;
          margin-right: 20px;
        }

        .blog-card {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.1);
          position: relative;
          display: flex;
          flex-direction: column;
        }

        .light-theme .blog-card {
          background: rgba(0, 0, 0, 0.03);
          border: 1px solid rgba(0, 0, 0, 0.1);
        }

        /* ✅ Blog Image Fix */
        .blog-image {
          width: 100%;
          height: 220px;
          overflow: hidden;
        }

        .blog-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.3s ease;
        }

        /* Hover zoom effect */
        .blog-image img:hover {
          transform: scale(1.05);
        }

        .blog-content {
          padding: 20px;
        }

        .blog-content h2 {
          font-size: 1.6rem;
          font-weight: 700;
          margin-bottom: 15px;
          color: #bbbbbb;
          line-height: 1.4;
        }

        .light-theme .blog-content h2 {
          color: #333333;
        }

        /* Author and Date opposite sides */
        .meta {
          display: flex;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .author {
          font-size: 0.95rem;
          color: #00ff88;
          font-weight: 600;
        }

        .date {
          font-size: 0.95rem;
          color: #cccccc;
        }

        .light-theme .date {
          color: #666666;
        }

        /* Explore Section */
        .light-theme .subtitle {
          color: #666666;
        }

        /* Responsive */
        @media (max-width: 1024px) {
          .container-wrapper {
            grid-template-columns: 1fr;
          }
          .left-side {
            margin-left: 0;
            text-align: center;
          }
          .right-side {
            margin-right: 0;
          }
        }

        @media (max-width: 768px) {
          .blogs-container {
            padding: 30px 40px;
          }

          .main-title {
            font-size: 2.2rem;
          }

          .subtitle {
            font-size: 1.1rem;
          }

          .blog-content h2 {
            font-size: 1.3rem;
          }
        }

        @media (max-width: 480px) {
          .blogs-container {
            padding: 20px 25px;
          }

          .main-title {
            font-size: 1.8rem;
          }

          .ai-button {
            padding: 10px 20px;
            font-size: 0.9rem;
          }

          .blog-content h2 {
            font-size: 1.1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Blogs;