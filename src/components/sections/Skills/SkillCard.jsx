import styles from "./Skills.module.css";
import SkillBar from "./SkillBar";

function SkillCard({ skill }) {
  return (
    <div className={styles.skillCard}>
      <div className={styles.skillHeader}>
        <span>{skill.name}</span>
        <span>{skill.level}%</span>
      </div>

      <SkillBar level={skill.level} />
    </div>
  );
}

export default SkillCard;