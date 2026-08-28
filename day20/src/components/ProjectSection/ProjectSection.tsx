import EmptyState from "../common/EmptyState";
import ProjectCard from "../ProjectCard";
import styles from "./ProjectSection.module.css";

function ProjectSection() {
  return (
    <section>
      <h2>Recent Projects</h2>
      <div className={styles.projectContainer}>
        <ProjectCard />
        <ProjectCard />
        <ProjectCard />
      </div>
      <EmptyState />
    </section>
  );
}

export default ProjectSection;
