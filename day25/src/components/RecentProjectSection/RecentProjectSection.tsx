import EmptyState from "../common/EmptyState";
import ProjectCard from "../ProjectCard";
import styles from "./RecentProjectSection.module.css";
import { projects } from "../../utils/constant";
function RecentProjectSection() {
  return (
    <section>
      <h2>Recent Projects</h2>
      {projects.length === 0 ? (
        <EmptyState content="No projects found" />
      ) : (
        <div className={styles.projectContainer}>
          {projects.map((each) => (
            <ProjectCard data={each} key={each.id} />
          ))}
        </div>
      )}
    </section>
  );
}

export default RecentProjectSection;
