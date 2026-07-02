import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import styles from "./Hero.module.css";
import heroData from "./heroData";

function SocialLinks() {
  return (
    <div className={styles.socialLinks}>
      <a
        href={heroData.github}
        target="_blank"
        rel="noreferrer"
      >
        <FaGithub />
      </a>

      <a
        href={heroData.linkedin}
        target="_blank"
        rel="noreferrer"
      >
        <FaLinkedin />
      </a>

      <a href={`mailto:${heroData.email}`}>
        <FaEnvelope />
      </a>
    </div>
  );
}

export default SocialLinks;