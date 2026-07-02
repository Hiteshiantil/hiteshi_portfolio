import styles from "./Hero.module.css";
import Container from "../../common/Container";

function Hero() {
  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.heroContent}>
          <p className={styles.greeting}>Hello 👋, I'm</p>

          <h1 className={styles.name}>Hiteshi Antil</h1>

          <h2 className={styles.role}>
            Full Stack Developer
          </h2>

          <p className={styles.description}>
            Building responsive, scalable, and modern web applications using
            React, Node.js, PostgreSQL, Flask, and JavaScript.
          </p>

          <div className={styles.buttons}>
            <button className={styles.primaryBtn}>
              View Projects
            </button>

            <button className={styles.secondaryBtn}>
              Download Resume
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;