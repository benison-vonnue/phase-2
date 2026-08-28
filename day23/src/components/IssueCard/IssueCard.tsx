import { useState } from "react";
import type { Issue } from "../../types/index.types";
import { relativeTime } from "../../utils/time";
import Badge from "../common/Badge";
import styles from "./IssueCard.module.css";
import EditIssueModal from "../EditIssueModal";

interface IssueCardProps {
  data: Issue;
  setData: React.Dispatch<React.SetStateAction<Issue[]>>;
}

function IssueCard({ data, setData }: IssueCardProps) {
  const [openEditModal, setOpenEditModal] = useState(false);
  const overdue = new Date(data.dueDate) < new Date(Date.now());
  return (
    <>
      {openEditModal && (
        <EditIssueModal
          data={data}
          setOpenEditIssueModal={setOpenEditModal}
          setData={setData}
        />
      )}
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
        <div className={styles.cardFooter}>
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
          <div>
            <button onClick={() => setOpenEditModal((val) => !val)}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path d="m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default IssueCard;
