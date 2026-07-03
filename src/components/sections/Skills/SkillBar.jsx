import styles from "./Skills.module.css";

function SkillBar({ level }) {
  return (
    <div className={styles.progress}>
      <div
        className={styles.progressFill}
        style={{ width: `${level}%` }}
      ></div>
    </div>
  );
}

export default SkillBar;