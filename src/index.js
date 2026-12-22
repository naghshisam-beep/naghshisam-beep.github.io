import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import {
  faReact,
  faHtml5,
  faCss3Alt,
  faJs,
  faGitAlt,
  faNodeJs,
  faPython,
} from "@fortawesome/free-brands-svg-icons";
import "./index.css";

import reportWebVitals from "./reportWebVitals";
const CData = [
  {
    icon: faHtml5,
    color: "	#E34F26",
  },
  {
    icon: faCss3Alt,
    color: "#1572B6",
  },
  {
    icon: faJs,
    color: "#F7DF1E",
  },
  {
    icon: faReact,
    color: "#61DAFB",
  },
  {
    icon: faPython,
    color: "#1572B6",
  },
  {
    icon: faGitAlt,
    color: "#F05032",
  },
  {
    icon: faNodeJs,
    color: "	#339933",
  },
  {
    ingredient:
      "I work with various programming languages and technologies, including HTML, CSS, JavaScript, React, Python, and Node.js. I enjoy designing and developing responsive websites, building interactive user interfaces, and creating useful applications. I have experience with frontend development, working with React components, and using Python for problem-solving and developing creative projects. I am always exploring new technologies, improving my coding skills, and challenging myself to turn creative ideas into real-world projects.",
  },
];
const MyProjects = [
  {
    name1: "SticMan",
    ingredients1:
      "This stick figure project was created in Python using the Turtle library. I spent two days working on it, and it is one of my best Python projects.",

    photoName1: "img/sticman.png",
  },
  {
    name1: "Game",
    ingredients1:
      "This Game project was created in Python using the Turtle and Random librarys. I spent two days working on it, and it is one of my best Python projects too.",

    photoName1: "img/Game.png",
  },
  {
    name1: "ParoteBlog",
    ingredients1:
      "This is my Parrot blog Project, which I created using HTML and CSS. It is my Biggest Project .",

    photoName1: "img/parrots.png",
  },
  {
    name1: "Lake",
    ingredients1:
      "This is my Post Card Project, which I created using HTML,CSS and Fontawsome. It is my Biutifules Project.",

    photoName1: "img/lake.png",
  },
  {
    name1: "Tik Tac Toe",
    ingredients1:
      "Espresso, vanilla syrup, steamed milk, and caramel drizzleI have also developed a Tic-Tac-Toe (X and O) game using JavaScript, HTML, and CSS.I used JavaScript to create the game logic and HTML and CSS to design its structure and appearance.",

    photoName1: "img/XO-GAME.png",
  },
  {
    name1: "ResturantMenu",
    ingredients1:
      "I created a restaurant menu using HTML, CSS, Tailwind CSS and basic JavaScript,. This project helped me improve my web development skills and create a simple, interactive design",

    photoName1: "img/resturant.png",
  },
  {
    name1: "ResturantMenu(React)",
    ingredients1:
      "I created a restaurant menu using HTML, CSS, Tailwind CSS, JavaScript and React. This project helped me improve my web development skills and create a simple, interactive design",

    photoName1: "img/reactResturant.png",
  },
  {
    name1: "WeatherApp",
    ingredients1:
      "I created a WeatherApp using HTML, CSS, JavaScript, React and API. This project helped me improve my web development skills and create a simple, interactive design",

    photoName1: "img/weatherApp.png",
  },
];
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
function Header() {
  return (
    <header className="header Card">
      <h1>My Portfolio</h1>

      <a className="ATag" href="#MyProjects">
        My Projects
      </a>
    </header>
  );
}
function AboutMe() {
  return (
    <div className="about Card">
      <img src="./img/my.png" alt="Sam Pictur" className="AImg" />
      <p>
        Hello! My name is Sam Naghshi. I am 13 years old and I am from Rasht,
        Iran. I am an eighth-grade student who is passionate about computers and
        technology. I have good computer skills and enjoy designing and
        developing websites using HTML and CSS. I am also interested in Python
        programming and robotics. I love learning new things, solving problems,
        and exploring new technologies. My goal is to improve my programming
        skills, create exciting projects, and become a skilled programmer in the
        future. Thank you for visiting my portfolio!
      </p>
    </div>
  );
}
function Coding() {
  const code = CData;
  const codee = code.length;

  return codee ? (
    <div className="CBorder Card">
      <div className="flex flex-row justify-center items-center gap-8">
        {CData.map((item, index) => (
          <CodingItem CData={item} key={index} />
        ))}
      </div>

      <p className="mt-6">
        I work with various programming languages and technologies, including
        HTML, CSS, JavaScript, React, Python, and Node.js. I enjoy designing and
        developing responsive websites, building interactive user interfaces,
        and creating useful applications. I have experience with frontend
        development, working with React components, and using Python for
        problem-solving and developing creative projects. I am always exploring
        new technologies, improving my coding skills, and challenging myself to
        turn creative ideas into real-world projects.
      </p>
    </div>
  ) : (
    <p>We Will Fix Bugs</p>
  );
}

function CodingItem({ CData }) {
  return (
    <div className="CTitle">
      <FontAwesomeIcon
        icon={CData.icon}
        style={{ color: CData.color }}
        className="text-[40px]"
      />
    </div>
  );
}
function Pro() {
  const projectt = MyProjects;
  const projecctt = projectt.length;
  return projecctt ? (
    <div id="MyProjects" className="PBorder Card">
      {MyProjects.map((item1) => (
        <ProjectId MyProjects={item1} key={item1.name1} />
      ))}
    </div>
  ) : (
    <p>We Will Fixe Bugs</p>
  );
}

function ProjectId({ MyProjects }) {
  return (
    <div>
      <img
        src={MyProjects.photoName1}
        alt={MyProjects.name1}
        className="PImg"
      />

      <div>
        <p>{MyProjects.ingredients1}</p>
      </div>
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
