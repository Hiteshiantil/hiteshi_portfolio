import styles from "./SectionHeading.module.css";

function SectionHeading({ title, subtitle }) {
  return (
    <div className={styles.heading}>
      <span className={styles.subtitle}>{subtitle}</span>

      <h2>{title}</h2>

      <div className={styles.line}></div>
    </div>
  );
}

export default SectionHeading;