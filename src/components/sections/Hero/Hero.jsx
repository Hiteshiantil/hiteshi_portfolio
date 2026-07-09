import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaPython,
  FaHtml5,
} from "react-icons/fa";
import { SiPostgresql } from "react-icons/si";

import styles from "./Hero.module.css";

import Container from "../../common/Container";
import HeroContent from "./HeroContent";

import profile from "../../../assets/images/profile.jpg";

function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <Container>
        <div className={styles.heroContainer}>
          {/* LEFT */}
          <motion.div
            className={styles.left}
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <HeroContent />
          </motion.div>

          {/* RIGHT */}
          <motion.div
            className={styles.right}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className={styles.imageWrapper}>
              {/* Orbit */}
              <div className={styles.orbit}>
                <div className={`${styles.techIcon} ${styles.react}`}>
                  <FaReact />
                </div>

                <div className={`${styles.techIcon} ${styles.node}`}>
                  <FaNodeJs />
                </div>

                <div className={`${styles.techIcon} ${styles.postgres}`}>
                  <SiPostgresql />
                </div>

                <div className={`${styles.techIcon} ${styles.git}`}>
                  <FaGitAlt />
                </div>

                <div className={`${styles.techIcon} ${styles.html}`}>
                  <FaHtml5 />
                </div>

                <div className={`${styles.techIcon} ${styles.python}`}>
                  <FaPython />
                </div>
              </div>

              <img
                src={profile}
                alt="Hiteshi Antil"
                className={styles.profileImage}
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;