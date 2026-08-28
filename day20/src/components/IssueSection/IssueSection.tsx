import EmptyState from "../common/EmptyState";
import IssueCard from "../IssueCard";
import styles from "./IssueSection.module.css";

function IssueSection() {
  return (
    <section>
      <h2>Recent Issues</h2>
      <div className={styles.issueContainer}>
        <IssueCard />
        <IssueCard />
        <IssueCard />
        <IssueCard />
      </div>
      <EmptyState />
    </section>
  );
}

export default IssueSection;
