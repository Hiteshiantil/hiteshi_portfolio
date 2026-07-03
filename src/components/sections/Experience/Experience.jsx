import styles from "./Experience.module.css";
import experienceData from "../../../data/experienceData";
import ExperienceCard from "./ExperienceCard";
import SectionHeading from "../../common/SectionHeading/SectionHeading";

function Experience() {
  return (
    <section className={styles.experience} id="experience">
      <div className={styles.container}>
        <SectionHeading
          subtitle="My Journey"
          title="Professional Experience"
        />

        <div className={styles.timeline}>
          {experienceData.map((experience) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;