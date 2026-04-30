const Takeaways = () => {
  return (
    <div className="container d-flex align-items-center justify-content-center flex-wrap d-none">
      <div className="row g-5">
        <div
          className="section-title text-center position-relative pb-3 mb-5 mx-auto"
          style={{ maxWidth: "600px" }}
        >
          <h1 className="mb-0">What You’ll Take Away</h1>
        </div>
      </div>

      <div className="row g-5">
        <div className="box">
          <div className="body">
            <div className="imgContainer">
              <img
                src="/img/2151908096.jpg"
                alt=""
                style={{ position: "absolute" }}
              />

              <div
                style={{
                  position: "relative",
                  top: "140px",
                  color: "#fff",
                  textAlign: "center",
                }}
              >
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #3ab0b9 15%, #5eb37c 100%)",
                    padding: "8px 30px",
                    color: "#fff",
                    textShadow: "1px 0px 0px #939393",
                    fontSize: "15px",
                    borderRadius: "10px",
                  }}
                >
                  A unified view of the customer
                </span>
              </div>
            </div>

            <div className="content d-flex flex-column align-items-center justify-content-center">
              <div>
                <h3 className="text-white fs-5">
                  A unified view of the customer
                </h3>
                <p className="fs-6 text-white">
                  Learn how organizations are bringing together social, service,
                  reviews and surveys into one AI-powered understanding of CX.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="box">
          <div className="body">
            <div className="imgContainer">
              <img
                src="/img/2151003705.jpg"
                alt=""
                style={{ position: "absolute" }}
              />

              <div
                style={{
                  position: "relative",
                  top: "140px",
                  color: "#fff",
                  textAlign: "center",
                }}
              >
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #3ab0b9 15%, #5eb37c 100%)",
                    padding: "8px 30px",
                    color: "#fff",
                    textShadow: "1px 0px 0px #939393",
                    fontSize: "15px",
                    borderRadius: "10px",
                  }}
                >
                  Human-AI collaboration in action
                </span>
              </div>
            </div>

            <div className="content d-flex flex-column align-items-center justify-content-center">
              <div>
                <h3 className="text-white fs-5">
                  Human-AI collaboration in action
                </h3>
                <p className="fs-6 text-white">
                  See how AI augments—not replaces—teams, enabling more
                  connected, consistent and human experiences.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="box">
          <div className="body">
            <div className="imgContainer">
              <img
                src="/img/980716-458780.jpg"
                alt=""
                style={{ position: "absolute" }}
              />

              <div
                style={{
                  position: "relative",
                  top: "140px",
                  color: "#fff",
                  textAlign: "center",
                }}
              >
                <span
                  style={{
                    background:
                      "linear-gradient(135deg, #3ab0b9 15%, #5eb37c 100%)",
                    padding: "8px 30px",
                    color: "#fff",
                    textShadow: "1px 0px 0px #939393",
                    fontSize: "15px",
                    borderRadius: "10px",
                  }}
                >
                  CX outcomes that matter
                </span>
              </div>
            </div>

            <div className="content d-flex flex-column align-items-center justify-content-center">
              <div>
                <h3 className="text-white fs-5">CX outcomes that matter</h3>
                <p className="fs-6 text-white">
                  From productivity and personalization to loyalty and brand
                  equity—understand what’s actually driving ROI.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Takeaways;