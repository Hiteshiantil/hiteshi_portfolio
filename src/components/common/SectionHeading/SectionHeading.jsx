import styles from "./SectionHeading.module.css";

function SectionHeading({ subtitle, title }) {
  return (
    <div className={styles.heading}>
      <p className={styles.subtitle}>{subtitle}</p>
      <h2 className={styles.title}>{title}</h2>
    </div>
  );
}

export default SectionHeading;