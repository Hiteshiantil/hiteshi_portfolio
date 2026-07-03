import { motion } from "framer-motion";
import styles from "./Hero.module.css";

import Container from "../../common/Container";
import HeroContent from "./HeroContent";

import profile from "../../../assets/images/profile.jpg";
<section className={styles.hero} id="hero"></section>
function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <Container>
        <div className={styles.heroContainer}>
          {/* Left Side - Text Content */}
          <motion.div
            className={styles.left}
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <HeroContent />
          </motion.div>

          {/* Right Side - Profile Image */}
          <motion.div
            className={styles.right}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src={profile}
              alt="Hiteshi Antil"
              className={styles.profileImage}
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;