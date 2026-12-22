import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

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
export default Footer;
