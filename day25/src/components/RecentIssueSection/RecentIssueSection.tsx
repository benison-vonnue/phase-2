import { useState } from "react";
import { issues } from "../../utils/constant";
import { filterData } from "../../utils/filter";
import EmptyState from "../common/EmptyState";
import IssueCard from "../IssueCard";
import styles from "./RecentIssueSection.module.css";

function RecentIssueSection() {
  const [data, setData] = useState(issues);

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
      <section>
        <div className={styles.recentIssueSectionHeader}>
          <h2>Recent Issues</h2>
        </div>
        {!filteredData.length && <EmptyState content="All issues resolved" />}
        <div className={styles.recentIssueSectionContainer}>
          {filteredData.map((each) => (
            <IssueCard data={each} setData={setData} key={each.id} />
          ))}
        </div>
      </section>
    </>
  );
}

export default RecentIssueSection;
