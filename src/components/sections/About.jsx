const About = () => {
  return (
    <div
      id="about"
      className="container-fluid py-5 wow fadeInUp"
      data-wow-delay="0.1s"
    >
      <div className="container py-5">
        <div className="row g-5">
          {/* Left Content */}
          <div className="col-lg-7">
            <div className="section-title position-relative pb-3 mb-2">
              <h1 className="mb-0 text-dark">Xperience AI with Adobe</h1>
              <h4>Powering Intelligent AI-Driven Experiences</h4>
            </div>

            <p className="mb-2">
              ObserveNow Media, in association with Adobe, invites you to an
              exclusive CXO Roundtable Evening designed for senior leaders
              across Marketing, Digital and Customer Experience functions.
            </p>

            <p className="mb-2">
              As enterprises accelerate towards experience-led growth, AI is
              transforming how brands create, personalize, and deliver customer
              journeys at scale. This invite-only gathering will bring together
              industry leaders for strategic conversations, peer learning, and
              high-value networking.
            </p>

            <p className="mb-2">
              Today’s customers expect seamless, personalized, and real-time
              experiences across every touchpoint. Businesses are now turning to
              AI to unlock faster content creation, smarter customer journeys,
              deeper insights, and stronger ROI.
            </p>

            <div className="row g-0 mb-3">
              <div
                className="col-sm-6 wow zoomIn colordark"
                data-wow-delay="0.2s"
              >
                <h5 className="mb-2">
                  <i className="fa fa-calendar-alt text-red me-3"></i>
                  14th May 2026
                </h5>

                <h5 className="mb-2">
                  <i className="fa fa-clock text-red me-3"></i>
                  6:30 PM onwards
                </h5>

                <h5 className="mb-2">
                  <i className="fa fa-map-marker text-red me-3"></i>
                  Bengaluru
                </h5>
              </div>
            </div>

            <a
              href="#connectwithus"
              className="btn btn-primary py-3 px-5 mt-0 wow zoomIn"
              data-wow-delay="0.9s"
            >
              Register Now
            </a>
          </div>

          {/* Right Video */}
          <div className="col-lg-5" style={{ minHeight: "500px" }}>
            <div className="position-relative h-100">
              <video
                poster="/img/banner1.avif"
                width="100%"
                height="100%"
                autoPlay
                playsInline
                loop
                muted
                className="banner-img"
                style={{
                  filter: "hue-rotate(5deg)",
                  margin: "-20px auto",
                  objectFit: "cover",
                  maxHeight: "600px",
                  maxWidth: "500px",
                  borderRadius: "10px",
                }}
              >
                <source src="/assets/img/269415_tiny.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;