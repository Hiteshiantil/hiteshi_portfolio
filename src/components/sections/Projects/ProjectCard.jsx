import { motion } from "framer-motion";
import ProjectGallery from "./ProjectGallery";
import styles from "./Projects.module.css";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function ProjectCard({ project, reverse }) {
  return (
    <motion.div
      className={`${styles.projectCard} ${
        reverse ? styles.reverse : ""
      }`}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >
      <div className={styles.imageSection}>
        <ProjectGallery
          images={project.images}
          title={project.title}
        />
      </div>

      <div className={styles.contentSection}>
        <div className={styles.topRow}>
          {project.id === 1 && (
            <span className={styles.featured}>
              ⭐ Featured
            </span>
          )}

        <span className={styles.organization}>
            {project.organization}
        </span>
        </div>

        <h2>{project.title}</h2>

        <p>{project.description}</p>

        <div className={styles.techContainer}>
          {project.technologies.map((tech) => (
            <span key={tech} className={styles.techBadge}>
              {tech}
            </span>
          ))}
        </div>

        <ul className={styles.features}>
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <div className={styles.buttons}>
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className={styles.githubBtn}
            >
              <FaGithub />
              GitHub
              </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className={styles.demoBtn}
            >
              <FaExternalLinkAlt />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default ProjectCard;