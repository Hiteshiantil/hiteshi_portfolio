import styles from "./Hero.module.css";

function HeroButtons() {
  return (
    <div className={styles.buttonGroup}>
      <button className={styles.primaryButton}>
        View Projects
      </button>

      <button className={styles.secondaryButton}>
        Download Resume
      </button>
    </div>
  );
}

export default HeroButtons;