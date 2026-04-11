import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }
    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          C<span className="hat-h2">ERTIF</span>
          <div>
            I<span className="do-h2"> CATIONS</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>AWS CERTIFIED SOLUTIONS ARCHITECT - ASSOCIATE</h3>
              <h4>Skynet Linux Training Center (<a href="https://cp.certmetrics.com/amazon/en/public/verify/credential/30269d445ee24b4093f6e37689135c5c" target="_blank" rel="noopener noreferrer" style={{color: "inherit", textDecoration: "underline"}}>Verify Link</a>)</h4>
              <p>
                Cloud Architecture • High Availability • Scalability • Infrastructure • Deployment
              </p>
              <h5>Core Services</h5>
              <div className="what-content-flex">
                <div className="what-tags">EC2</div>
                <div className="what-tags">VPC</div>
                <div className="what-tags">IAM</div>
                <div className="what-tags">S3</div>
                <div className="what-tags">RDS</div>
                <div className="what-tags">CloudWatch</div>
                <div className="what-tags">Auto Scaling</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>RED HAT CERTIFIED SYSTEM ADMINISTRATOR (RHCSA)</h3>
              <h4>Skynet Linux Training Center (<a href="https://rhtapps.redhat.com/verify?certId=240-139-451" target="_blank" rel="noopener noreferrer" style={{color: "inherit", textDecoration: "underline"}}>Verify Link</a>)</h4>
              <p>
                System Administration • Network Security • Shell Scripting • Troubleshooting • Operations
              </p>
              <h5>Core Skills</h5>
              <div className="what-content-flex">
                <div className="what-tags">Linux Admin</div>
                <div className="what-tags">User Mgmt</div>
                <div className="what-tags">Networking</div>
                <div className="what-tags">Firewalls</div>
                <div className="what-tags">Sys Monitoring</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
