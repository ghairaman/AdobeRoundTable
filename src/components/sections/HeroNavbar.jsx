// components/HeroNavbar.jsx

const HeroNavbar = () => {
  return (
    <div id="home" className="container-fluid position-relative p-0">
      <nav className="navbar navbar-expand-lg navbar-dark px-5 py-3 py-lg-0">
        <a href="#home" className="navbar-brand p-0">
          <h1 className="m-0">
            <img
              src="/assets/img/Adobe-logo.png"
              alt="Adobe Logo"
              style={{ maxWidth: "200px", display: "none" }}
            />
          </h1>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarCollapse"
        >
          <span className="fa fa-bars"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarCollapse">
          <div className="navbar-nav ms-auto py-0">
            <a href="#home" className="nav-item nav-link active">
              Home
            </a>
            <a href="#about" className="nav-item nav-link">
              About
            </a>
            <a href="#agenda" className="nav-item nav-link">
              Agenda
            </a>
            <a href="#contact" className="nav-item nav-link">
              Contact
            </a>
          </div>

          <a
            href="#connectwithus"
            className="txt btn btn-primary py-2 px-4 ms-3"
          >
            Register Now
          </a>
        </div>
      </nav>

      <div
        id="header-carousel"
        className="carousel slide carousel-fade"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              className="w-100"
              src="/assets/img/adobe-23-4-1.png"
              alt="Hero Banner"
            />

            <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
              <div className="p-3" style={{ maxWidth: "900px" }}>
                <h5 className="text-white text-uppercase mb-3 animated slideInDown"></h5>
                <h1 className="display-1 text-white mb-md-4 animated zoomIn"></h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroNavbar;