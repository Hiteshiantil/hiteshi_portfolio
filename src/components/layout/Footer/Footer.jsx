import Container from "../../common/Container";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <p>© 2026 Hiteshi Antil. All Rights Reserved.</p>
      </Container>
    </footer>
  );
}

export default Footer;