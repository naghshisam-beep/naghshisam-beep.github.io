import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import reportWebVitals from "./reportWebVitals";
const CData = [
  {
    name: "Python",
    ingredients:
      "I have a good understanding of Python programming, including its basic concepts, logic, and core principles. I have also attended Python programming class and developed several projects, including a Rock Paper Scissors game, a game using the Turtle graphics library, and a stick-figure drawing using Turtle.",

    photoName: "img/python.png",
  },
  {
    name: "HTML-and-CSS",
    ingredients:
      "I have a good understanding of HTML and CSS and know how to design websites. I am familiar with their main tags, rules, and principles. I have also attended web development class and created many interesting and creative projects using these technologies.s",

    photoName: "img/htmlcss.png",
  },
  {
    name: "Java-Script",
    ingredients:
      "I also have some knowledge of JavaScript and I am currently taking a course to improve my programming skills and learn more about this language. I am familiar with some of its basic concepts and enjoy practicing what I learn by creating small projects. One of my projects is a Tic-Tac-Toe (X and O) game",

    photoName: "img/js-logo.png",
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
];
function App() {
  return (
    <div className="container">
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
      <a href="./about.html" target="_blank" className="ATag">
        About This Portfolio
      </a>
      <a className="ATag" href="#MyProjects">
        My Projects
      </a>
    </header>
  );
}
function AboutMe() {
  return (
    <div className="about Card">
      <img src="./img/my.png" alt="Sam Pictur" className="aboutimg ATag" />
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
      {CData.map((item) => (
        <CodingItem CData={item} key={item.name} />
      ))}
    </div>
  ) : (
    <p>We Will Fixe Bugs</p>
  );
}

function CodingItem({ CData }) {
  return (
    <div className="CTitle">
      <img src={CData.photoName} alt={CData.name} className="CodingLanguages" />

      <div>
        <p>{CData.ingredients}</p>
      </div>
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
