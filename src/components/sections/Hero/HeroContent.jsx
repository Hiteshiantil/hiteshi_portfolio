import styles from "./Hero.module.css";
import HeroButtons from "./HeroButtons";
import SocialLinks from "./SocialLinks";
import heroData from "./heroData";

function HeroContent() {
  return (
    <>
      <p className={styles.greeting}>
        Hello, I'm
      </p>

      <h1 className={styles.name}>
        {heroData.name}
      </h1>

      <h2 className={styles.role}>
        {heroData.roles[0]}
      </h2>

      <p className={styles.description}>
        {heroData.description}
      </p>

      <HeroButtons />

      <SocialLinks />
    </>
  );
}

export default HeroContent;