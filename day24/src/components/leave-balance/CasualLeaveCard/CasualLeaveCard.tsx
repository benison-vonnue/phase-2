import styles from "./CasualLeaveCard.module.css";

interface Props {
  data: {
    used: number;
    total: number;
  };
}

const CasualLeaveCard = ({ data }: Props) => {
  return (
    <article className={styles.card}>
      <div className={styles.cardHeadingContainer}>
        <div className={styles.cardHeading}>Casual Leave</div>
        <div className={styles.cardSvg}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 2v2"></path>
            <path d="M14 2v2"></path>
            <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"></path>
            <path d="M6 2v2"></path>
          </svg>
        </div>
      </div>
      <div className={styles.cardContent}>
        <span className={styles.contentPrimary}>{data.used}</span>
        <span className={styles.contentSecondary}>
          / {data.total} days left
        </span>
      </div>
      <div className={styles.progressBarContainer}>
        <div
          className={styles.progressBar}
          style={{ width: `${(data.used / data.total) * 100}%` }}
        ></div>
      </div>
      <div className={styles.cardFooter}>
        <span>{data.used} used</span>
        <span>{data.total - data.used} remaining</span>
      </div>
    </article>
  );
};

export default CasualLeaveCard;
