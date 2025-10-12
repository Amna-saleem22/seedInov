import React from 'react'

const Ai = () => {
  return (
    <>
    
        <div className="ai-section py-5" style={{ color: "rgb(222, 228, 233)" }}>
        <div className="container">
          {/* Main Heading */}
          <h3 className="mb-4 text-center text-md-start">
            Ready to tap into the power of AI? Start your Journey Today!
          </h3>

          {/* Two Side by Side Divs */}
          <div className="row g-4 justify-content-center">
            {/* Left Div */}
            <div className="col-12 col-md-6">
              <div className="p-3 p-md-4 rounded shadow text-dark h-100 d-flex flex-column justify-content-between bg-white">
                {/* Limited Time Offer */}
                <div className="text-end">
                  <span className="badge bg-white text-dark px-3 py-2 fw-bold">
                    Limited Time Offer
                  </span>
                </div>

                {/* Heading */}
                <h4 className="fw-bold mt-3" style={{ color: "rgb(222, 228, 233)" }}>AI Intro Workshop</h4>

                {/* Paragraph */}
                <p className="mt-3 text-secondary">
                  Attend a free of cost workshop with our elite Product & AI Team.
                  This workshop will help us grasp the stage and type of your business,
                  and provide you with AI relevant insights and strategies based on the
                  unique needs of your business.
                </p>

                {/* Button */}
                <div className="mt-4 text-end">
                  <button className="btn btn-success px-4 px-md-5 py-2 py-md-3 fw-bold fs-6 fs-md-5">
                    Book a Free Workshop
                  </button>
                </div>
              </div>
            </div>

            {/* Right Div */}
            <div className="col-12 col-md-6">
              <div className="p-3 p-md-4 rounded shadow text-dark h-100 d-flex flex-column justify-content-between bg-white">
                {/* Limited Time Offer */}
                <div className="text-end">
                  <span className="badge bg-white text-dark px-3 py-2 fw-bold">
                    Limited Time Offer
                  </span>
                </div>

                {/* Heading */}
                <h4 className="fw-bold mt-3" style={{ color: "rgb(222, 228, 233)" }}>AI Intro Workshop</h4>

                {/* Paragraph */}
                <p className="mt-3 text-secondary">
                  Attend a free of cost workshop with our elite Product & AI Team.
                  This workshop will help us grasp the stage and type of your business,
                  and provide you with AI relevant insights and strategies based on the
                  unique needs of your business.
                </p>

                {/* Button */}
                <div className="mt-4 text-end">
                  <button className="btn btn-success px-4 px-md-5 py-2 py-md-3 fw-bold fs-6 fs-md-5">
                    Book a Free Workshop
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    
    
    </>
  )
}

export default Ai