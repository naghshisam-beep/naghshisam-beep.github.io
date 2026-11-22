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
function App() {}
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
