import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faReact } from "@fortawesome/free-brands-svg-icons";
function Helps() {
  return (
    <div>
      <div>
        <h1>Welcome to My Portfolio! </h1>
        <h2>How To...</h2>
        <ol>
          <li>
            <strong>Navigate Between Pages:</strong>Use the navbar to navigate
            between the Blog, About Us, and Home pages.
          </li>

          <li>
            <strong>Fix Errors:</strong>If you see an "Error" error, turn on
            your VPN and try again.
          </li>
        </ol>

        <h3>
          <FontAwesomeIcon icon={faReact} className="text-cyan-500 text-3xl" />
          POWERD BUY REACT
          <FontAwesomeIcon icon={faReact} className="text-cyan-500 text-3xl" />
        </h3>
      </div>
    </div>
  );
}
export default Helps;
