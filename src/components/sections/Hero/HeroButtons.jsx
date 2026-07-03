import styles from "./Hero.module.css";
import personalData from "../../../data/personalData";

function HeroButtons() {
  return (
    <div className={styles.buttonGroup}>
      <a href="#projects">
        <button className={styles.primaryButton}>
          View Projects
        </button>
      </a>

      <a
        href={personalData.resume}
        download
      >
        <button className={styles.secondaryButton}>
          Download Resume
        </button>
      </a>
    </div>
  );
}

export default HeroButtons;