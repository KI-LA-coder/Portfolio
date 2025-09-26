import './about.css';
function About(){
    return(
        <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                I'm a passionate Full Stack Web Developer specializing in AI integration, 
                with over 3 years of experience building scalable web applications. 
                I combine modern web technologies with artificial intelligence to create 
                intelligent, user-centric solutions.
              </p>

              <div className="timeline">

                  <div className="timeline-item">
                  <div className="timeline-year">May 2021 - July 2023<p>2 years+</p></div>
                  <div className="timeline-content">
                    <h4>Software Engineer</h4>
                    <p>Vision Tree (India)</p>
                  </div>
                </div>

                <div className="timeline-item">
                  <div className="timeline-year">Aug 2024 - Present<p>1 year+</p></div>
                  <div className="timeline-content">
                    <h4>Full Stack Developer -- AI integration</h4>
                    <p>VantageERP LLC (Remote)</p>
                  </div>
                </div>





              </div>
            </div>
          </div>
        </div>
      </section>
    )
};

export default About;