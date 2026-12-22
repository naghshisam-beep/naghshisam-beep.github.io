import React, { useEffect } from "react";
import Header from "../components/header";
import AboutMe from "../components/about";
import Coding from "../components/coding";
import Pro from "../components/projects";
import Footer from "../components/footer";
function Main() {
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
export default Main;
