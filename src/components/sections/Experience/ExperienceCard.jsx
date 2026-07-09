import styles from "./Experience.module.css";

function ExperienceCard({ experience }) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>{experience.role}</h3>
        <div className={styles.dateSection}>
          <span className={styles.duration}>
            {experience.duration}
          </span>

  <span className={styles.year}>
    {experience.duration.slice(-4)}
  </span>
</div>
      </div>

      <h4>{experience.company}</h4>

      <p>📍 {experience.location} </p>

      <div className={styles.techStack}>
        {experience.technologies.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>

      <ul>
        {experience.achievements.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ExperienceCard;