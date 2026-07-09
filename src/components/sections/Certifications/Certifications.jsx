import styles from "./Certifications.module.css";
import certificationsData from "../../../data/certificationsData";
import CertificationCard from "./CertificationCard";
import SectionHeading from "../../common/SectionHeading/SectionHeading";

function Certifications() {
  return (
    <section className={styles.certifications} id="certifications">
      <div className={styles.container}>
        <SectionHeading
          subtitle="Learning Journey"
          title="Certifications"
        />

        <div className={styles.grid}>
          {certificationsData.map((certification) => (
            <CertificationCard
              key={certification.id}
              certification={certification}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;