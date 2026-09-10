import type { Dispatch, SetStateAction } from "react";
import { useLeaveData } from "../../context/LeaveDataContext";
import styles from "./ViewRequest.module.css";
import { getDate, getTotalDays } from "../../utils/dates";
import type { Leave } from "../../types";

interface Props {
  id: string;
  setOpenViewRequestModal: Dispatch<SetStateAction<boolean>>;
}

function getColorForType({ type }: Pick<Leave, "type">) {
  switch (type) {
    case "Paid Time Off":
      return "rgb(99, 102, 241)";
    case "Sick Leave":
      return "rgb(245, 158, 11)";
    case "Casual Leave":
      return "rgb(16, 185, 129)";
    case "Unpaid Leave":
      return "rgb(100, 116, 139)";
  }
}

function getColorForStatus({ status }: Pick<Leave, "status">) {
  switch (status) {
    case "Approved":
      return "rgb(16, 185, 129)";
    case "Pending":
      return "rgb(245, 158, 11)";
    case "Rejected":
      return "rgb(239, 68, 68)";
  }
}

const ViewRequest = ({ id, setOpenViewRequestModal }: Props) => {
  const leave = useLeaveData();
  if (!leave) throw new Error("Leave Data Context not Found");
  const data = leave.getLeave(id);

  return (
    <div className={styles.modalContainer}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>Request Details</h2>
          <button onClick={() => setOpenViewRequestModal(false)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
          </button>
        </div>
        <dl className={styles.content}>
          <div className={styles.list}>
            <dt>Type</dt>
            <dd style={{ color: getColorForType({ type: data.type }) }}>
              {data.type}
            </dd>
          </div>
          <div className={styles.list}>
            <dt>Status</dt>
            <dd style={{ color: getColorForStatus({ status: data.status }) }}>
              {data.status}
            </dd>
          </div>
          <div className={styles.list}>
            <dt>Start Date</dt>
            <dd>{getDate(data.startDate)}</dd>
          </div>
          <div className={styles.list}>
            <dt>End Date</dt>
            <dd>{getDate(data.endDate)}</dd>
          </div>
          <div className={styles.list}>
            <dt>Duration</dt>
            <dd>
              {getTotalDays(data.startDate, data.endDate)}{" "}
              {getTotalDays(data.startDate, data.endDate) === "1"
                ? "day"
                : "days"}
            </dd>
          </div>
          <div className={styles.list}>
            <dt>Submitted</dt>
            <dd>{getDate(data.submissionDate)}</dd>
          </div>
          <div className={styles.list}>
            <dt>Reason</dt>
            <dd>{data.reason}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
};

export default ViewRequest;
