const SpeakersAndKeyDiscussion = () => {
  return (
    <>
      {/* Speakers Section */}
      <div
        id="speakers"
        className="container-fluid py-5 wow fadeInUp d-none"
        data-wow-delay="0.1s"
      >
        <div className="container py-5">
          <div
            className="section-title text-center position-relative pb-3 mb-5 mx-auto"
            style={{ maxWidth: "600px" }}
          >
            <h1 className="mb-0">Speakers</h1>
          </div>

          <div className="row g-5 glider justify-content-center">
            <p style={{ textAlign: "center" }}>To Be Annouced Soon</p>

            <div className="col-lg-3" style={{ display: "none" }}>
              <div className="row g-5">
                <div
                  className="col-12 wow zoomIn text-center"
                  data-wow-delay="0.8s"
                  style={{
                    visibility: "visible",
                    animationDelay: "0.8s",
                    animationName: "zoomIn",
                  }}
                >
                  <div className="bg-primaryxc1 rounded d-flex align-items-center justify-content-center mb-3">
                    <img
                      src="/assets/img/puneet-sharma.png"
                      className="imgspeaker"
                      style={{ width: "90%" }}
                      alt="Puneet Sharma"
                    />
                  </div>
                  <h4>Puneet Sharma</h4>
                  <p className="mb-0">
                    Data & AI Sales Lead
                    <br />
                    Google Cloud
                    <br />
                    &nbsp;
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3" style={{ display: "none" }}>
              <div className="row g-5">
                <div
                  className="col-12 wow zoomIn text-center"
                  data-wow-delay="0.8s"
                  style={{
                    visibility: "visible",
                    animationDelay: "0.8s",
                    animationName: "zoomIn",
                  }}
                >
                  <div className="bg-primaryxc1 rounded d-flex align-items-center justify-content-center mb-3">
                    <img
                      src="/assets/img/Ashwin.png"
                      className="imgspeaker"
                      style={{ width: "90%" }}
                      alt="Ashwin"
                    />
                  </div>
                  <h4>Ashwin</h4>
                  <p className="mb-0">
                    Distinguished Engineer & Senior Director of AI
                    <br />
                    Office of the CTO
                    <br />
                    Google Cloud
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-3" style={{ display: "none" }}>
              <div className="row g-5">
                <div
                  className="col-12 wow zoomIn text-center"
                  data-wow-delay="0.8s"
                  style={{
                    visibility: "visible",
                    animationDelay: "0.8s",
                    animationName: "zoomIn",
                  }}
                >
                  <div className="bg-primaryxc1 rounded d-flex align-items-center justify-content-center mb-3">
                    <img
                      src="/assets/img/RK_Kupalla.png"
                      className="imgspeaker"
                      style={{ width: "90%" }}
                      alt="RK Kupalla"
                    />
                  </div>
                  <h4>RK Kupalla</h4>
                  <p className="mb-0">
                    CTO & Co-Founder
                    <br />
                    Cloudside Technologies
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Discussion Areas */}
      <div
        className="container-fluid mt-5 py-5 wow fadeInUp"
        data-wow-delay="0.1s"
        style={{
          background:
            "url('/assets/img/ai-technology-network_668641-3087.jpg') no-repeat center center",
          backgroundSize: "cover",
          visibility: "visible",
          animationDelay: "0.1s",
          animationName: "fadeInUp",
        }}
      >
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-lg-6">
              <div
                className="section-title text-left position-relative pb-3 mb-5 mx-auto"
                style={{ maxWidth: "800px" }}
              >
                <h2 className="mb-4 text-white">Key Discussion Areas</h2>

                <p className="mb-4 text-white">
                  Xperience AI with Adobe is a curated executive forum focused
                  on how modern enterprises are leveraging AI to redefine
                  customer engagement and digital experiences.
                </p>

                <p className="mb-0 text-white">
                  This closed-door roundtable will feature insightful
                  discussions, practical use cases, and networking with senior
                  decision-makers shaping the future of customer experience.
                </p>

                <p className="mb-0 text-white">
                  This forum will explore how organizations can:
                </p>
              </div>

              <div className="row g-5">
                <div className="col-lg-12 mt-1">
                  <ul
                    className="text-white"
                    style={{ listStyleType: "disclosure-closed" }}
                  >
                    <li className="mb-3">
                      Scaling personalization using AI across channels
                    </li>
                    <li className="mb-3">
                      Generative AI for faster content production and creative
                      excellence
                    </li>
                    <li className="mb-3">
                      Building intelligent customer journeys with predictive
                      insights
                    </li>
                    <li className="mb-3">
                      Real-time data platforms for smarter decisions
                    </li>
                    <li className="mb-3">
                      AI-driven engagement strategies for modern consumers
                    </li>
                    <li className="mb-3">
                      Measuring ROI from AI-powered experience initiatives
                    </li>
                    <li className="mb-3">
                      Balancing innovation, privacy, and governance in AI
                      adoption
                    </li>
                    <li className="mb-3">
                      Future of digital experience platforms in the AI era
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SpeakersAndKeyDiscussion;