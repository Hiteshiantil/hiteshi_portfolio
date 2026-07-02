import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

import styles from "./Navbar.module.css";

import Container from "../../common/Container";
import navigation from "../../../data/navigation";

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
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive ? styles.active : ""
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <button className={styles.resumeBtn}>
            Resume
          </button>
        </motion.nav>
      </Container>
    </header>
  );
}

export default Navbar;