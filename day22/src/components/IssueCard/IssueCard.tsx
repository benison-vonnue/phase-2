import type { Issue } from "../../types/index.types";
import { relativeTime } from "../../utils/time";
import Badge from "../common/Badge";
import styles from "./IssueCard.module.css";

interface IssueCardProps {
  data: Issue;
}

function IssueCard({ data }: IssueCardProps) {
  const overdue =
    new Date(data.time) < new Date(Date.now() - 24 * 60 * 60 * 1000);
  return (
    <div
      className={styles.card}
      style={{
        borderColor:
          data.status === "completed" ? "#A4F4CF" : "rgba(0, 0, 0, 0.25)",
      }}
    >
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
        <Badge priority={data.priority} />
      </div>
      <span
        className={styles.divider}
        style={{
          borderColor:
            data.status === "completed" ? "#A4F4CF" : "rgba(0, 0, 0, 0.25)",
        }}
      ></span>
      <div>
        <div
          style={{
            color:
              overdue && data.status === "completed"
                ? "#009966"
                : overdue
                  ? "#fc563d"
                  : "",
          }}
        >
          {relativeTime(data.time)}
        </div>
        <div>
          by <span className={styles.author}>{data.createdBy}</span>
        </div>
      </div>
    </div>
  );
}

export default IssueCard;
