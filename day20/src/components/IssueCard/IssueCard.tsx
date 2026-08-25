import Badge from "../common/Badge";
import styles from "./IssueCard.module.css";

function IssueCard() {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <div className={styles.cardTitle}>issue title</div>
          <div className={styles.cardTag}>tag</div>
        </div>
        <Badge />
      </div>
      <span className={styles.divider}></span>
      <div>
        <div>time</div>
        <div>
          by <span className={styles.author}>Some person</span>
        </div>
      </div>
    </div>
  );
}

export default IssueCard;
