import styles from "./Projects.module.css";
import projectsData from "../../../data/projectsData";
import ProjectCard from "./ProjectCard";
import SectionHeading from "../../common/SectionHeading/SectionHeading";

function Projects() {
  return (
    <section className={styles.projects} id="projects">
      <div className={styles.container}>
        <SectionHeading
          subtitle="My Work"
          title="Featured Projects"
        />

        {projectsData.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            reverse={index % 2 !== 0}
          />
        ))}
      </div>
    </section>
  );
}

export default Projects;