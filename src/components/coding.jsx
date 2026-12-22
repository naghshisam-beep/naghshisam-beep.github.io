import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faReact,
  faHtml5,
  faCss3Alt,
  faJs,
  faGitAlt,
  faNodeJs,
  faPython,
} from "@fortawesome/free-brands-svg-icons";
const CData = [
  {
    icon: faHtml5,
    color: "#E34F26",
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
];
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
export default Coding;
