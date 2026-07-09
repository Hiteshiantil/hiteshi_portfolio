import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import styles from "./Footer.module.css";
import contactData from "../../sections/Contact/ContactData";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        <h2>Hiteshi Antil</h2>

        <p>
          • Full Stack Developer • Analyst
        </p>

        <div className={styles.socials}>
          <a href={contactData.github} target="_blank" rel="noreferrer">
            <FaGithub />
          </a>

          <a href={contactData.linkedin} target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>

          <a href={`mailto:${contactData.email}`}>
            <FaEnvelope />
          </a>
        </div>

        <p className={styles.copy}>
          © {new Date().getFullYear()} Hiteshi Antil. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;