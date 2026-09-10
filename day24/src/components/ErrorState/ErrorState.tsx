import { useLeaveData } from "../../context/LeaveDataContext";
import styles from "./ErrorState.module.css";

interface Props {
  content: string;
}

const ErrorState = ({ content }: Props) => {
  const leave = useLeaveData();

  if (!leave) {
    throw new Error("Leave context not found");
  }

  return (
    <div className={styles.errorContainer}>
      <div className={styles.leftContainer}>
        <span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" x2="12" y1="8" y2="12"></line>
            <line x1="12" x2="12.01" y1="16" y2="16"></line>
          </svg>
        </span>
        {content}
      </div>
      <button className={styles.btn} onClick={() => leave.retryFunction()}>
        <span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"></path>
            <path d="M21 3v5h-5"></path>
            <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"></path>
            <path d="M8 16H3v5"></path>
          </svg>
        </span>
        Retry
      </button>
    </div>
  );
};

export default ErrorState;
