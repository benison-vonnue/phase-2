import EmptyState from "../common/EmptyState";
import ProjectCard from "../ProjectCard";
import styles from "./RecentProjectSection.module.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { fetchProjects } from "../../utils/fetch";
import type { Project } from "../../types/index.types";
function RecentProjectSection() {
  const [data, setData] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("Loading");
  const navigate = useNavigate();
  useEffect(() => {
    const getIssue = async () => {
      try {
        const resp = await fetchProjects();
        if (!resp.ok) {
          return;
        }
        const json = await resp.json();
        setIsLoading(false);
        setData((json as { payload: Project[] }).payload);
      } catch (err) {
        if (err instanceof TypeError) {
          setMessage("Server Error. Please try again later");
          return;
        }
        navigate("/404");
      }
    };

    getIssue();
  }, []);
  return (
    <>
      {isLoading ? (
        <div>{message}</div>
      ) : (
        <>
          <section>
            <h2>Recent Projects</h2>
            {data.length === 0 ? (
              <EmptyState content="No projects found" />
            ) : (
              <div className={styles.projectContainer}>
                {data.map((each) => (
                  <ProjectCard data={each} key={each.id} />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </>
  );
}

export default RecentProjectSection;
