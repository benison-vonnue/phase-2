import styles from "./UnpaidLeaveCard.module.css";

interface Props {
  data: {
    used: number;
    total: number;
  };
}

const UnpaidLeaveCard = ({ data }: Props) => {
  return (
    <article className={styles.card}>
      <div className={styles.cardHeadingContainer}>
        <div className={styles.cardHeading}>Paid Time Off</div>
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
            <path d="M8 2v3"></path>
            <path d="M16 2v3"></path>
            <rect x="3" y="3" width="18" height="18" rx="2"></rect>
            <path d="M3 9h18"></path>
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

export default UnpaidLeaveCard;
