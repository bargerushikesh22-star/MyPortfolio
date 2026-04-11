import { PropsWithChildren, useEffect, useState } from "react";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setShowToast(true), 2000);
    const timer2 = setTimeout(() => setShowToast(false), 7000);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <>
      {showToast && (
        <div className="welcome-toast">
          👋 Welcome to my DevOps & Cloud Portfolio!
        </div>
      )}
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              RUSHIKESH
              <br />
              <span>BARGE</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>A Cloud & DevOps</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Engineer</div>
              <div className="landing-h2-2">Associate</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Associate</div>
              <div className="landing-h2-info-1">Engineer</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
