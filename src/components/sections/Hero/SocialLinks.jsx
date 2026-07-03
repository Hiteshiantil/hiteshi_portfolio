import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import styles from "./Hero.module.css";
import personalData from "../../../data/personalData";

function SocialLinks() {
  return (
    <div className={styles.socialLinks}>
      <a
        href={personalData.github}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <FaGithub />
      </a>

      <a
        href={personalData.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
      >
        <FaLinkedin />
      </a>

      <a
        href={`mailto:${personalData.email}`}
        aria-label="Email"
      >
        <FaEnvelope />
      </a>
    </div>
  );
}

export default SocialLinks;