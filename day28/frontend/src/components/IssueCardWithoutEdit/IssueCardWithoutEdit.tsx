import type { Issue } from "../../types/index.types";
import { relativeTime } from "../../utils/time";
import Badge from "../common/Badge";
import styles from "./IssueCardWithoutEdit.module.css";

interface IssueCardProps {
  data: Issue;
}

function IssueCardWithoutEdit({ data }: IssueCardProps) {
  const overdue = new Date(data.dueDate) < new Date(Date.now());
  return (
    <>
      <div
        className={styles.card}
        style={{
          borderColor:
            data.status === "resolved" ? "#A4F4CF" : "rgba(0, 0, 0, 0.25)",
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
              data.status === "resolved" ? "#A4F4CF" : "rgba(0, 0, 0, 0.25)",
          }}
        ></span>
        <div className={styles.cardFooter}>
          <div>
            <div
              style={{
                color:
                  overdue && data.status === "resolved"
                    ? "#009966"
                    : overdue
                      ? "#fc563d"
                      : "",
              }}
            >
              {relativeTime(data.createdAt)}
            </div>
            <div>
              by <span className={styles.author}>{data.createdBy}</span>
            </div>
          </div>
          <div></div>
        </div>
      </div>
    </>
  );
}

export default IssueCardWithoutEdit;
