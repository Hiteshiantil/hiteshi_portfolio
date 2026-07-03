import styles from "./Skills.module.css";
import SkillCard from "./SkillCard";

function SkillCategory({ category }) {
  return (
    <div className={styles.categoryCard}>
      <h3>{category.category}</h3>

      {category.skills.map((skill) => (
        <SkillCard
          key={skill.name}
          skill={skill}
        />
      ))}
    </div>
  );
}

export default SkillCategory;