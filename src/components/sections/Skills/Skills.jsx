import styles from "./Skills.module.css";
import skillsData from "../../../data/skillsData";

import SectionHeading from "../../common/SectionHeading/SectionHeading";
import SkillCategory from "./SkillCategory";

function Skills() {
  return (
    <section className={styles.skills} id="skills">
        
      <div className={styles.container}>
        <SectionHeading
          subtitle="My Expertise"
          title="Technical Skills"
        />

        <div className={styles.skillsGrid}>
          {skillsData.map((category) => (
            <SkillCategory
              key={category.category}
              category={category}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;