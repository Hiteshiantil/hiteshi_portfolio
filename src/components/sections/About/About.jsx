import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaBriefcase,
  FaMapMarkerAlt,
  FaLaptopCode,
} from "react-icons/fa";

import styles from "./About.module.css";
import aboutData from "./aboutData";

import SectionHeading from "../../common/SectionHeading/SectionHeading";

function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <SectionHeading subtitle="Know More" title="About Me" />

        <div className={styles.aboutWrapper}>
          {/* LEFT */}

          <motion.div
            className={styles.left}
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3>Passionate Software Developer</h3>

            <p className={styles.intro}>
              {aboutData.intro}
            </p>

            <div className={styles.highlights}>
              <div className={styles.highlight}>
                ✔ Full Stack Development
              </div>

              <div className={styles.highlight}>
                ✔ Data Visualization
              </div>

              <div className={styles.highlight}>
                ✔ Data Analytics
              </div>

              <div className={styles.highlight}>
                ✔ Problem Solving
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}

          <motion.div
            className={styles.right}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className={styles.infoCard}>
              <FaGraduationCap className={styles.icon} />

              <div>
                <h4>Education</h4>

                <p>{aboutData.education.degree}</p>

                <span>
                  {aboutData.education.branch}
                </span>

                <span>
                  {aboutData.education.college}
                </span>

                <span>
                  {aboutData.education.cgpa}
                </span>
              </div>
            </div>

            <div className={styles.infoCard}>
              <FaBriefcase className={styles.icon} />

              <div>
                <h4>Career Goal</h4>

                <p>{aboutData.career}</p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <FaMapMarkerAlt className={styles.icon} />

              <div>
                <h4>Location</h4>

                <p>{aboutData.location}</p>
              </div>
            </div>

            <div className={styles.infoCard}>
              <FaLaptopCode className={styles.icon} />

              <div>
                <h4>Interests</h4>

                <p>{aboutData.interests.join(" • ")}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* STATS */}

        <div className={styles.stats}>
          {aboutData.stats.map((stat) => (
            <motion.div
              key={stat.label}
              className={styles.statCard}
              whileHover={{ y: -10 }}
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