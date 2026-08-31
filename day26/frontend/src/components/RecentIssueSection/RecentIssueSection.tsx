import { useEffect, useState } from "react";
import { filterData } from "../../utils/filter";
import EmptyState from "../common/EmptyState";
import IssueCard from "../IssueCard";
import styles from "./RecentIssueSection.module.css";
import type { Issue } from "../../types/index.types";
import { fetchIssues } from "../../utils/fetch";
import { useNavigate } from "react-router";

function RecentIssueSection() {
  const [data, setData] = useState<Issue[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("Loading");

  const navigate = useNavigate();

  useEffect(() => {
    const getIssue = async () => {
      try {
        const resp = await fetchIssues();
        if (!resp.ok) {
          return;
        }
        const json = await resp.json();
        setData((json as { payload: Issue[] }).payload);
        setIsLoading(false);
      } catch (err) {
        if (err instanceof TypeError) {
          setMessage("");
          return;
        }
        navigate("/404");
      }
    };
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
    [...data],
  );
  return (
    <>
      {isLoading ? (
        <>
          <div>{message}</div>
          {message !== "Loading" && <a href="/">Try Again</a>}
        </>
      ) : (
        <>
          <section>
            <div className={styles.recentIssueSectionHeader}>
              <h2>Recent Issues</h2>
            </div>
            {!filteredData.length && (
              <EmptyState content="All issues resolved" />
            )}
            <div className={styles.recentIssueSectionContainer}>
              {filteredData.map((each) => (
                <IssueCard data={each} setData={setData} key={each.id} />
              ))}
            </div>
          </section>
        </>
      )}
    </>
  );
}

export default RecentIssueSection;
