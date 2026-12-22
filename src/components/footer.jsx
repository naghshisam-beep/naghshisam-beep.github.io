import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <div className="Footer Card">
      <p>
        This portfolio was designed and developed entirely by me.
        <NavLink to="https://github.com/naghshisam-beep">Me On GitHub!</NavLink>
        <FontAwesomeIcon icon={faGithub} size="2x" color="#181717" />
      </p>
    </div>
  );
}
export default Footer;
