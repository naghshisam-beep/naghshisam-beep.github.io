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
export default Pro;
