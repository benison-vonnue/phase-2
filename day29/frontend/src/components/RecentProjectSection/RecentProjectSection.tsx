import EmptyState from "../common/EmptyState";
import ProjectCard from "../ProjectCard";
import styles from "./RecentProjectSection.module.css";
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { fetchProjects } from "../../utils/fetch";
import type { Project } from "../../types/index.types";
import { AuthContext } from "../../context/AuthContext";

interface FetchStatusObject {
  isLoading: boolean;
  message: "Loading" | "Server Error. Please try again later" | "Success";
  data: Project[];
}

function RecentProjectSection() {
  const [fetchStatus, setFetchStatus] = useState<FetchStatusObject>({
    isLoading: true,
    message: "Loading",
    data: [],
  });

  const navigate = useNavigate();

  const auth = useContext(AuthContext);

  const getIssue = async () => {
    try {
      const resp = await fetchProjects({ token: auth!.userToken as string });
      if (!resp.ok) {
        return;
      }
      const json = await resp.json();
      setFetchStatus({
        isLoading: false,
        data: (json as { payload: Project[] }).payload,
        message: "Success",
      });
    } catch (err) {
      if (err instanceof TypeError) {
        setFetchStatus((prev) => ({
          ...prev,
          message: "Server Error. Please try again later",
        }));
        return;
      }
      navigate("/404");
    }
  };
  useEffect(() => {
    getIssue();
  }, []);
  return (
    <section>
      <h2>Recent Projects</h2>
      {fetchStatus.isLoading ? (
        <>
          <div>{fetchStatus.message}</div>
          {fetchStatus.message !== "Loading" && (
            <>
              <button onClick={() => getIssue()}>Retry</button>
            </>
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
  );
}

export default RecentProjectSection;
