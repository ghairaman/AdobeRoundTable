const Contact = () => {
  return (
    <div
      id="contact"
      className="container-fluid text-light mt-5 wow fadeInUp"
      data-wow-delay="0.1s"
    >
      <div className="container">
        <div
          className="row justify-content-left gx-5"
          style={{
            background:
              "url('/assets/img/14117-691554.jpg') no-repeat center center",
            backgroundSize: "cover",
            minHeight: "400px",
            borderRadius: "20px",
          }}
        >
          <div className="col-lg-8 p-5">
            <div className="section-title1 position-relative pt-3 pb-3 mb-5">
              <h1 className="mb-3 text-light">For More Queries</h1>

              <h3 className="text-light">Rahul Kumawat</h3>

              <h5 className="text-light">+91 9967515423</h5>

              <h5>
                <a
                  href="mailto:rahul@observenow.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-light"
                >
                  rahul@observenow.com
                </a>
              </h5>

              <a
                href="#connectwithus"
                target="_blank"
                className="btn btn-primary py-3 px-5 mt-3 wow zoomIn"
                data-wow-delay="0.9s"
              >
                Express Your Interest
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;