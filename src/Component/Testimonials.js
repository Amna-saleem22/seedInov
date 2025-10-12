import React, { useRef } from "react";

function ClientsSection() {
  const video1 = useRef(null);
  const video2 = useRef(null);

  const handleMouseEnter = (video) => {
    video.current.play();
  };

  const handleMouseLeave = (video) => {
    video.current.pause();
    video.current.currentTime = 0;
  };

  return (
    <div
      className="container-fluid d-flex align-items-center py-5"
      style={{
        backgroundImage: "url('/map.webp')", // background map image
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh", // parent height increased
      }}
    >
      <div className="row align-items-center w-100">
        {/* Left side: Text + Videos */}
        <div className="col-md-5 ms-md-5 ps-md-5"> {/* extra margin from left */}
          {/* Sub-heading */}
          <h4 className="mb-3" style={{ color: "#00ff88" }}>
            Our Clients Are Our Super Heroes
          </h4>

          {/* Main Heading */}
          <h1 className="text-light mb-4" style={{ lineHeight: "1.5" }}>
            We take pride in delivering excellence through{" "}
            <span style={{ color: "#00ff88" }}>Quality products</span>, 
            professional Training, and Streamlined{" "}
            <span style={{ color: "#00ff88" }}>execution</span>.
          </h1>

          {/* 2 videos side by side */}
          <div className="d-flex gap-4">
            {/* Video 1 */}
            <div
              className="card bg-black text-white shadow-lg rounded-3 overflow-hidden"
              style={{ width: "220px" }}
            >
              <video
                ref={video1}
                src="/sam.mp4"
                className="w-100"
                muted
                onMouseEnter={() => handleMouseEnter(video1)}
                onMouseLeave={() => handleMouseLeave(video1)}
              />
              <div className="card-body text-center p-2">
                <h6 className="text-success mb-1">Client One</h6>
                <p className="mb-0 small">Designation</p>
              </div>
            </div>

            {/* Video 2 */}
            <div
              className="card bg-black text-white shadow-lg rounded-3 overflow-hidden"
              style={{ width: "220px" }}
            >
              <video
                ref={video2}
                src="/oscar.mp4"
                className="w-100"
                muted
                onMouseEnter={() => handleMouseEnter(video2)}
                onMouseLeave={() => handleMouseLeave(video2)}
              />
              <div className="card-body text-center p-2">
                <h6 className="text-success mb-1">Client Two</h6>
                <p className="mb-0 small">Company</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right side blank */}
        <div className="col-md-7"></div>
      </div>
    </div>
  );
}

export default ClientsSection;
