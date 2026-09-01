import { useEffect, useState } from "react";
import { filterData } from "../../utils/filter";
import EmptyState from "../common/EmptyState";
import IssueCard from "../IssueCard";
import styles from "./RecentIssueSection.module.css";
import type { Issue } from "../../types/index.types";
import { fetchIssues } from "../../utils/fetch";
import { useNavigate } from "react-router";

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

  const getIssue = async () => {
    try {
      const resp = await fetchIssues();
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

  const filteredData = filterData(
    {
      status: "open",
      search: "",
      priority: "",
      sortBy: "",
      sortDirection: "asc",
    },
    [...fetchStatus.data],
  );

  const setData = (callback: (params: Issue[]) => Issue[]) => {
    const newState = callback(fetchStatus.data);
    setFetchStatus((prev) => ({
      ...prev,
      data: newState,
    }));
  };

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
            {!filteredData.length && (
              <EmptyState content="All issues resolved" />
            )}
            <div className={styles.recentIssueSectionContainer}>
              {filteredData.map((each) => (
                <IssueCard data={each} setData={setData} key={each.id} />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}

export default RecentIssueSection;
