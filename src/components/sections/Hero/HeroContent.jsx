import { TypeAnimation } from "react-type-animation";
import styles from "./Hero.module.css";
import HeroButtons from "./HeroButtons";
import SocialLinks from "./SocialLinks";
import personalData from "../../../data/personalData";

function HeroContent() {
  return (
    <>
      <div className={styles.topInfo}>
  <p className={styles.greeting}>
    Hello, I'm
  </p>

  <span className={styles.status}>
    🟢 Available for Full-Time Opportunities
  </span>
</div>

<h1 className={styles.name}>
  Hiteshi Antil
</h1>

<p className={styles.location}>
  📍 Sonipat, Haryana, India
</p>


      <TypeAnimation
        sequence={[
          ...personalData.title.flatMap((role) => [role, 2000]),
        ]}
        wrapper="h2"
        speed={50}
        repeat={Infinity}
        className={styles.role}
      />

      <p className={styles.description}>
        {personalData.summary}
      </p>

      <HeroButtons />

      <SocialLinks />
    </>
  );
}

export default HeroContent;