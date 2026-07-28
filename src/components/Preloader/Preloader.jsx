import { useEffect, useState } from "react";
import "./Preloader.css";

function Preloader({ onFinish }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const minTime = new Promise((resolve) => setTimeout(resolve, 1600));
    const pageLoaded = new Promise((resolve) => {
      if (document.readyState === "complete") {
        resolve();
      } else {
        window.addEventListener("load", resolve, { once: true });
      }
    });

    Promise.all([minTime, pageLoaded]).then(() => {
      setExiting(true);
      setTimeout(onFinish, 650);
    });
  }, [onFinish]);

  return (
    <div
      className={`preloader ${exiting ? "preloader--exit" : ""}`}
      role="status"
      aria-label="Loading"
    >
      <div className="preloader__reel" aria-hidden="true">
        <span className="preloader__ring preloader__ring--outer" />
        <span className="preloader__ring preloader__ring--inner" />
        <span className="preloader__dot" />
      </div>

      <div className="preloader__text" aria-hidden="true">
        <span>SOAD</span>
        <span className="preloader__text-accent">HOSNY</span>
      </div>

      <div className="preloader__bar" aria-hidden="true">
        <span className="preloader__bar-fill" />
      </div>
    </div>
  );
}

export default Preloader;
