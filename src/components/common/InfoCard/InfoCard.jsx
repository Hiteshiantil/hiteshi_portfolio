import styles from "./InfoCard.module.css";

function InfoCard({ icon, title, children }) {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>{icon}</div>

      <h3>{title}</h3>

      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
}

export default InfoCard;