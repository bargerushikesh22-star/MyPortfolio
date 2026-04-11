import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Technical Associate</h4>
                <h5>ESDS Software Solution Limited</h5>
              </div>
              <h3>2025 - Present</h3>
            </div>
            <p>
              Responsible for dedicated eNlight Cloud monitoring operations, including server onboarding, SNMP configuration, alert management, and continuous health monitoring of infrastructure and applications. Supported Docker and Kubernetes environments in production.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Intern – Technical Support (L1)</h4>
                <h5>Planethub Multicorp Pvt. Ltd.</h5>
              </div>
              <h3>2024 - 2025</h3>
            </div>
            <p>
              Provided L1 technical support for hosting environments using cPanel/WHM. Managed DNS, domain and email configuration, and assisted with server monitoring, security, and performance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
