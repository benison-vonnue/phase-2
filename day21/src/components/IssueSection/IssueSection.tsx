import EmptyState from "../common/EmptyState";
import IssueCard from "../IssueCard";
import styles from "./IssueSection.module.css";
import { issues } from "../../utils/constant";

function IssueSection() {
  return (
    <section>
      <h2>Recent Issues</h2>
      {!issues.length && <EmptyState />}
      <div className={styles.issueContainer}>
        {issues.map((each) => (
          <IssueCard data={each} key={each.id} />
        ))}
      </div>
    </section>
  );
}

export default IssueSection;
