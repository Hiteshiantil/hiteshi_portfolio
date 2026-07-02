import { NavLink } from "react-router-dom";
import Container from "../common/Container";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <header className={styles.header}>
      <Container>
        <nav className={styles.navbar}>
          <div className={styles.logo}>
            Hiteshi<span>.</span>
          </div>

          <ul className={styles.navLinks}>
            <li>
              <NavLink to="/">Home</NavLink>
            </li>

            <li>
              <NavLink to="/about">About</NavLink>
            </li>

            <li>
              <NavLink to="/skills">Skills</NavLink>
            </li>

            <li>
              <NavLink to="/experience">Experience</NavLink>
            </li>

            <li>
              <NavLink to="/projects">Projects</NavLink>
            </li>

            <li>
              <NavLink to="/contact">Contact</NavLink>
            </li>
          </ul>

          <button className={styles.resumeBtn}>
            Resume
          </button>
        </nav>
      </Container>
    </header>
  );
}

export default Navbar;