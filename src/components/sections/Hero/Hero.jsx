import styles from "./Hero.module.css";

import Container from "../../common/Container";
import HeroContent from "./HeroContent";

import profile from "../../../assets/images/profile.jpg";

function Hero() {
  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.heroContainer}>
          <div className={styles.left}>
            <HeroContent />
          </div>

          <div className={styles.right}>
            <img
              src={profile}
              alt="Hiteshi Antil"
              className={styles.profileImage}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;