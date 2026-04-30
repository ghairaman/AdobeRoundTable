const Register = () => {
  return (
    <section id="connectwithus">
      <div
        className="container-fluid py-5 wow fadeInUp"
        data-wow-delay="0.1s"
        style={{
          background: "url('/assets/img/11988.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container py-5">
          <div
            className="section-title text-center position-relative pb-3 mb-5 mx-auto"
            style={{ maxWidth: "800px" }}
          >
            <h1 className="mb-0 text-white">Register Now</h1>
          </div>

          <div className="row g-5">
            <div className="col-lg-6 wow slideInUp" data-wow-delay="0.3s">
              <form
                action="https://forms.zohopublic.in/observenow/form/XperienceAIwithAdobePoweringintelligentAIdrivenexp/formperma/-lEl_GNV_RawO4cntMPs9xwAilQfwhelnmm2bblwxv4/htmlRecords/submit"
                name="form"
                id="form"
                method="POST"
                acceptCharset="UTF-8"
                encType="multipart/form-data"
              >
                <input type="hidden" name="zf_referrer_name" value="" />
                <input type="hidden" name="zf_redirect_url" value="" />
                <input type="hidden" name="zc_gad" value="" />

                <table width="100%" border="0" cellPadding="6" cellSpacing="0">
                  <tbody>
                    {[
                      ["Name", "SingleLine", ""],
                      ["Email", "Email", ""],
                      ["Mobile", "PhoneNumber_countrycode", ""],
                      ["Designation", "SingleLine1", ""],
                      ["Organisation", "SingleLine2", ""],
                      ["City", "SingleLine3", "City"],
                    ].map(([label, name, placeholder]) => (
                      <tr key={name}>
                        <td>
                          <label style={{ color: "#fff", fontSize: "14px" }}>
                            {label} <em>*</em>
                          </label>
                          <br />
                          <input
                            type="text"
                            name={name}
                            maxLength="255"
                            placeholder={placeholder}
                            style={{
                              width: "90%",
                              padding: "10px",
                              borderRadius: "10px",
                              border: "1px solid #ddd",
                              boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
                            }}
                          />
                        </td>
                      </tr>
                    ))}

                    <tr>
                      <td style={{ paddingTop: "10px" }}>
                        <button
                          className="btn btn-primary"
                          type="submit"
                          style={{
                            padding: "10px 22px",
                            border: "none",
                            cursor: "pointer",
                            background: "#fff",
                            color: "#000",
                          }}
                        >
                          Submit
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </form>
            </div>

            <div
              className="col-lg-6 wow slideInUp text-center"
              data-wow-delay="0.3s"
            >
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
                <source src="/assets/img/280244_tiny.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;