import { FaAward, FaExternalLinkAlt } from "react-icons/fa";
import styles from "./Certifications.module.css";

function CertificationCard({ certification }) {
  return (
    <div className={styles.card}>
      <div className={styles.icon}>
        <FaAward />
      </div>

      <h3>{certification.title}</h3>

      <p className={styles.issuer}>
        {certification.issuer}
      </p>

      <span className={styles.date}>
        {certification.date}
      </span>

      <p className={styles.description}>
        {certification.description}
      </p>

      {certification.credential !== "#" && (
        <a
          href={certification.credential}
          target="_blank"
          rel="noreferrer"
          className={styles.button}
        >
          View Credential <FaExternalLinkAlt />
        </a>
      )}
    </div>
  );
}

export default CertificationCard;