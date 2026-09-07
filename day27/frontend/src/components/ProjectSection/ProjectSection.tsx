import EmptyState from "../common/EmptyState";
import ProjectCard from "../ProjectCard";
import styles from "./ProjectSection.module.css";
import useProjects from "../../hooks/useProjects";

function ProjectSection() {
  const { fetchStatus, getProjects } = useProjects();
  return (
    <>
      <section>
        <h2>Projects</h2>
        {fetchStatus.isLoading ? (
          <>
            <div>{fetchStatus.message}</div>
            {fetchStatus.message !== "Loading" && (
              <button onClick={() => getProjects()}>Try Again</button>
            )}
          </>
        ) : (
          <>
            {fetchStatus.data.length === 0 ? (
              <EmptyState content="No projects found" />
            ) : (
              <div className={styles.projectContainer}>
                {fetchStatus.data.map((each) => (
                  <ProjectCard data={each} key={each.id} />
                ))}
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}

export default ProjectSection;
