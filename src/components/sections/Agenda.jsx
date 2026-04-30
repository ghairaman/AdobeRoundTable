const Agenda = () => {
  return (
    <>
      <section id="agenda" className="py-5">
        <div className="container-wrapper">
          <div className="heading-box">
            <h2>Agenda</h2>
            <div className="heading-line"></div>
          </div>

          <div className="timeline-wrapper">
            <div className="timeline-item">
              <div className="timeline-card left-side reveal-item show">
                <div className="timeline-time">6:30 PM – 7:00 PM</div>
                <div className="timeline-title">
                  Arrival, Registration & Welcome Networking
                </div>
                <div className="timeline-desc"></div>
              </div>
              <div className="timeline-dot">
                <span></span>
              </div>
              <div></div>
            </div>

            <div className="timeline-item">
              <div></div>
              <div className="timeline-dot">
                <span></span>
              </div>
              <div className="timeline-card right-side reveal-item show">
                <div className="timeline-time">7:00 PM – 7:10 PM</div>
                <div className="timeline-title">
                  Opening Note & Context Setting
                </div>
                <div className="timeline-desc"></div>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-card left-side reveal-item show">
                <div className="timeline-time">7:10 PM – 7:30 PM</div>
                <div className="timeline-title">
                  Industry Perspective: AI in Experience Transformation
                </div>
                <div className="timeline-desc"></div>
              </div>
              <div className="timeline-dot">
                <span></span>
              </div>
              <div></div>
            </div>

            <div className="timeline-item">
              <div></div>
              <div className="timeline-dot">
                <span></span>
              </div>
              <div className="timeline-card right-side reveal-item show">
                <div className="timeline-time">7:30 PM – 8:15 PM</div>
                <div className="timeline-title">
                  CXO Roundtable Interactive Discussion
                </div>
                <div className="timeline-desc"></div>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-card left-side reveal-item show">
                <div className="timeline-time">8:15 PM – 8:30 PM</div>
                <div className="timeline-title">
                  Key Takeaways & Closing Remarks
                </div>
                <div className="timeline-desc"></div>
              </div>
              <div className="timeline-dot">
                <span></span>
              </div>
              <div></div>
            </div>

            <div className="timeline-item">
              <div></div>
              <div className="timeline-dot">
                <span></span>
              </div>
              <div className="timeline-card right-side reveal-item show">
                <div className="timeline-time">8:30 PM Onwards</div>
                <div className="timeline-title">
                  Networking Cocktails & Dinner
                </div>
                <div className="timeline-desc"></div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ height: "10px" }}>
          <p></p>
        </div>
      </section>

      <section id="agenda-hidden" className="d-none">
        <div className="container-wrapper">
          <div className="heading-box">
            <h2>Agenda</h2>
            <div className="heading-line"></div>
          </div>

          <div className="timeline-wrapper">
            <div className="timeline-item">
              <div className="timeline-card left-side reveal-item show">
                <div className="timeline-time">08:00 AM – 09:00 AM</div>
                <div className="timeline-title">
                  Welcome Breakfast &amp; Informal Networking
                </div>
                <div className="timeline-desc"></div>
              </div>
              <div className="timeline-dot">
                <span></span>
              </div>
              <div></div>
            </div>

            <div className="timeline-item">
              <div></div>
              <div className="timeline-dot">
                <span></span>
              </div>
              <div className="timeline-card right-side reveal-item show">
                <div className="timeline-time">09:00 AM – 09:10 AM</div>
                <div className="timeline-title">Opening Note – ObserveNow</div>
                <div className="timeline-desc"></div>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-card left-side reveal-item show">
                <div className="timeline-time">09:10 AM – 09:30 AM</div>
                <div className="timeline-title">
                  Context Setting – Google Workspace &amp; Persistent
                </div>
                <div className="timeline-desc"></div>
              </div>
              <div className="timeline-dot">
                <span></span>
              </div>
              <div></div>
            </div>

            <div className="timeline-item">
              <div></div>
              <div className="timeline-dot">
                <span></span>
              </div>
              <div className="timeline-card right-side reveal-item show">
                <div className="timeline-time">09:30 AM – 10:30 AM</div>
                <div className="timeline-title">
                  Curated Roundtable Discussion
                </div>
                <div className="timeline-desc"></div>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-card left-side reveal-item show">
                <div className="timeline-time">10:30 AM – 10:40 AM</div>
                <div className="timeline-title">
                  Group Photograph &amp; Closing Note
                </div>
                <div className="timeline-desc"></div>
              </div>
              <div className="timeline-dot">
                <span></span>
              </div>
              <div></div>
            </div>
          </div>
        </div>

        <div style={{ height: "10px" }}>
          <p></p>
        </div>
      </section>
    </>
  );
};

export default Agenda;