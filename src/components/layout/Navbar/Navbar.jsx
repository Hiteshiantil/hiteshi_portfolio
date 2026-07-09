import { motion } from "framer-motion";

import styles from "./Navbar.module.css";

import Container from "../../common/Container";
import navigation from "../../../data/navigation";
import personalData from "../../../data/personalData";
import { FaDownload } from "react-icons/fa";

function Navbar() {
  return (
    <header className={styles.header}>
      <Container>
        <motion.nav
          className={styles.navbar}
          initial={{ y: -80 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className={styles.logo}>
            HA<span>.</span>
          </div>

          <ul className={styles.navLinks}>
            {navigation.map((item) => (
              <li key={item.name}>
                <a href={item.path}>{item.name}</a>
              </li>
            ))}
          </ul>

          <a
            href={personalData.resume}
            download
            className={styles.resumeBtn}
          >
            <FaDownload style={{ marginRight: "8px" }} />
              Resume
          </a>
        </motion.nav>
      </Container>
    </header>
  );
}

export default Navbar;