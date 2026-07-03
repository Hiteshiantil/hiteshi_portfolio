import styles from "./About.module.css";
import aboutData from "./aboutData";

import SectionHeading from "../../common/SectionHeading/SectionHeading";
import InfoCard from "../../common/InfoCard/InfoCard";

import { motion } from "framer-motion";
<section className={styles.about} id="about"></section>
function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <SectionHeading
          subtitle="Know More"
          title="About Me"
        />

        <motion.p
          className={styles.intro}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          {aboutData.intro}
        </motion.p>

        <div className={styles.grid}>
          <InfoCard icon="🎓" title="Education">
            <p>{aboutData.education.degree}</p>
            <p>{aboutData.education.branch}</p>
            <p>{aboutData.education.college}</p>
            <p>{aboutData.education.cgpa}</p>
          </InfoCard>

          <InfoCard icon="💼" title="Career Goal">
            <p>{aboutData.career}</p>
          </InfoCard>

          <InfoCard icon="📍" title="Location">
            <p>{aboutData.location}</p>
          </InfoCard>

          <InfoCard icon="🚀" title="Interests">
            <ul>
              {aboutData.interests.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </InfoCard>
        </div>

        <div className={styles.stats}>
          {aboutData.stats.map((stat) => (
            <motion.div
              key={stat.label}
              className={styles.statCard}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
            >
              <h2>{stat.number}</h2>
              <p>{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;