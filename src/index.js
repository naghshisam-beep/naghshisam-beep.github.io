import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

import Header from "./components/header";
import AboutMe from "./components/about";
import Coding from "./components/coding";
import Pro from "./components/projects";
import "./index.css";

import reportWebVitals from "./reportWebVitals";

function App() {
  useEffect(() => {
    document.querySelector("dialog").showModal();
  }, []);

  return (
    <div className="container">
      <dialog className="dialog ">
        <h2 className="text-[20px] font-semibold mb-[5px]">HELLO 😃</h2>
        <p className="text-[15px] font-semibold mb-[10px]">
          WELLCOME TO MY PORTFOLIO
        </p>
        <button
          onClick={() => document.querySelector("dialog").close()}
          className="close"
        >
          CLOSE
        </button>
      </dialog>

      <Header />
      <AboutMe />
      <Coding />
      <Pro />
      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <div className="Footer Card">
      <p>
        This portfolio was designed and developed entirely by me.
        <a
          href="https://github.com/naghshisam-beep/react-portfolio"
          target="-blank"
        >
          Me On GitHub!
        </a>
        <FontAwesomeIcon icon={faGithub} size="2x" color="#181717" />
      </p>
    </div>
  );
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
