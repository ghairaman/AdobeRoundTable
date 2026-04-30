const Footer = () => {
  return (
    <div
      className="container-fluid bg-red text-light mt-5 wow fadeInUp"
      data-wow-delay="0.1s"
    >
      <div className="container">
        <div className="row justify-content-center gx-5">
          <div className="col-lg-4 col-md-6 footer-about1">
            <div className="d-flex flex-column align-items-center justify-content-center text-center h-100 bg-primary1 p-4">
              
              <a href="index.html" className="navbar-brand">
                <img
                  src="https://observenow.com/assets/imgs/observenow-logo-full.png"
                  alt="ObserveNow"
                  style={{ width: "80%", marginBottom: "0px" }}
                />
              </a>

              <div className="d-flex mt-4 footersocial">
                <a
                  className="btn btn-primary btn-square me-2"
                  href="https://twitter.com/ObservenowMedia"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fa-brands fa-x-twitter">X</i>
                </a>

                <a
                  className="btn btn-primary btn-square me-2"
                  href="https://facebook.com/ObserveNow"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fab fa-facebook-f fw-normal"></i>
                </a>

                <a
                  className="btn btn-primary btn-square me-2"
                  href="http://linkedin.com/company/observenow/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fab fa-linkedin-in fw-normal"></i>
                </a>

                <a
                  className="btn btn-primary btn-square me-2"
                  href="http://instagram.com/now_observe"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fab fa-instagram fw-normal"></i>
                </a>

                <a
                  className="btn btn-primary btn-square"
                  href="https://www.youtube.com/@ObserveNowMedia"
                  target="_blank"
                  rel="noreferrer"
                >
                  <i className="fab fa-youtube fw-normal"></i>
                </a>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;