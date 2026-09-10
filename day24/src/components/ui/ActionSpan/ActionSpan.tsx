import { useState } from "react";
import styles from "./ActionSpan.module.css";
import ViewRequest from "../../leave-request/ViewRequest";
import useLeaveData from "../../../hooks/useLeaveData";

interface Props {
  status: "Approved" | "Rejected" | "Pending";
  id: string;
}

const PendingActionSpan = ({ id }: Omit<Props, "status">) => {
  const [openViewRequestModal, setOpenViewRequestModal] = useState(false);
  const leave = useLeaveData();
  if (!leave) throw new Error("Leave Context not found");
  return (
    <>
      {openViewRequestModal && (
        <ViewRequest
          id={id}
          setOpenViewRequestModal={setOpenViewRequestModal}
        />
      )}
      <div className={styles.actionContainer}>
        <button
          className={styles.primarybtn}
          onClick={() => setOpenViewRequestModal(true)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
        </button>
        <button
          className={styles.deletebtn}
          onClick={() => leave.deleteLeave(id)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 11v6"></path>
            <path d="M14 11v6"></path>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
            <path d="M3 6h18"></path>
            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    </>
  );
};

const DefaultActionSpan = ({ id }: Omit<Props, "status">) => {
  const [openViewRequestModal, setOpenViewRequestModal] = useState(false);
  return (
    <>
      {openViewRequestModal && (
        <ViewRequest
          id={id}
          setOpenViewRequestModal={setOpenViewRequestModal}
        />
      )}
      <div className={styles.actionContainer}>
        <button
          className={styles.primarybtn}
          onClick={() => setOpenViewRequestModal(true)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
        </button>
      </div>
    </>
  );
};

const ActionSpan = ({ status, id }: Props) => {
  switch (status) {
    case "Approved":
    case "Rejected":
      return <DefaultActionSpan id={id} />;
    case "Pending":
      return <PendingActionSpan id={id} />;
  }
};

export default ActionSpan;
