import Badge from "../common/Badge";
import styles from "./IssueCard.module.css";

interface Issue {
  id: string;
  title: string;
  tags: string[];
  time: string;
  createdBy: string;
  overdue: boolean;
}

interface IssueCardProps {
  data: Issue;
}

function IssueCard({ data }: IssueCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.cardHeaderContent}>
          <div className={styles.cardTitle}>{data.title}</div>
          <div className={styles.cardTagContainer}>
            {data.tags.map((each) => (
              <div className={styles.cardTag} key={`${each}_${data.id}`}>
                {each}
              </div>
            ))}
          </div>
        </div>
        <Badge />
      </div>
      <span className={styles.divider}></span>
      <div>
        <div style={{ color: data.overdue ? "#fc563d" : "" }}>{data.time}</div>
        <div>
          by <span className={styles.author}>{data.createdBy}</span>
        </div>
      </div>
    </div>
  );
}

export default IssueCard;
