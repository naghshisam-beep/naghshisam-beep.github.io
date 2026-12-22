import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faReact } from "@fortawesome/free-brands-svg-icons";
import styles from "./help.module.css";
function Helps() {
  return (
    <div className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.h}>Welcome to My Portfolio! </h1>
        <h2 className={styles.h}>How To...</h2>
        <ol className={styles.ol}>
          <li className={styles.li}>
            <strong>Navigate Between Pages:</strong>Use the navbar to navigate
            between the Blog, About Us, and Home pages.
          </li>

          <li className={styles.li}>
            <strong>Fix Errors:</strong>If you see an "Error" error, turn on
            your VPN and try again.
          </li>
        </ol>

        <h3 className={styles.h}>
          <FontAwesomeIcon icon={faReact} className="text-cyan-500 text-3xl" />
          POWERD BUY REACT
          <FontAwesomeIcon icon={faReact} className="text-cyan-500 text-3xl" />
        </h3>
      </div>
    </div>
  );
}
export default Helps;
