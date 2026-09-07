import { useContext, useEffect, useState } from "react";
import EmptyState from "../common/EmptyState";
import styles from "./RecentIssueSection.module.css";
import type { Issue } from "../../types/index.types";
import { fetchIssues } from "../../utils/fetch";
import { useNavigate } from "react-router";
import IssueCardWithoutEdit from "../IssueCardWithoutEdit";
import { AuthContext } from "../../context/AuthContext";

interface FetchStatusObject {
  isLoading: boolean;
  message: "Loading" | "Server Error. Please try again" | "Successs";
  data: Issue[];
}

function RecentIssueSection() {
  const [fetchStatus, setFetchStatus] = useState<FetchStatusObject>({
    isLoading: true,
    message: "Loading",
    data: [],
  });

  const navigate = useNavigate();

  const auth = useContext(AuthContext);

  const getIssue = async () => {
    try {
      const resp = await fetchIssues({
        params: { status: "open" },
        token: auth!.userToken as string,
      });
      if (!resp.ok) {
        return;
      }
      const json = await resp.json();

      setFetchStatus({
        isLoading: false,
        message: "Successs",
        data: (json as { payload: Issue[] }).payload,
      });
    } catch (err) {
      if (err instanceof TypeError) {
        setFetchStatus((prev) => ({
          ...prev,
          message: "Server Error. Please try again",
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
    <>
      <section>
        <div className={styles.recentIssueSectionHeader}>
          <h2>Recent Issues</h2>
        </div>
        {fetchStatus.isLoading ? (
          <>
            <div>{fetchStatus.message}</div>
            {fetchStatus.message !== "Loading" && (
              <button onClick={() => getIssue()}>Try Again</button>
            )}
          </>
        ) : (
          <>
            {!fetchStatus.data.length && (
              <EmptyState content="All issues resolved" />
            )}
            <div className={styles.recentIssueSectionContainer}>
              {fetchStatus.data.map((each) => (
                <IssueCardWithoutEdit data={each} key={each.id} />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}

export default RecentIssueSection;
