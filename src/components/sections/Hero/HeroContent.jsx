import { TypeAnimation } from "react-type-animation";
import styles from "./Hero.module.css";
import HeroButtons from "./HeroButtons";
import SocialLinks from "./SocialLinks";
import personalData from "../../../data/personalData";

function HeroContent() {
  return (
    <>
      <p className={styles.greeting}>
        Hello, I'm
      </p>

      <h1 className={styles.name}>
        {personalData.name}
      </h1>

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