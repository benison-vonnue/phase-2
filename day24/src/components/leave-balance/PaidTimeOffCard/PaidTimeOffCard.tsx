import styles from "./PaidTimeOffCard.module.css";

interface Props {
  data: {
    used: number;
    total: number;
  };
}

const PaidTimeOffCard = ({ data }: Props) => {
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
            <path d="M12 13v7a2 2 0 0 0 4 0"></path>
            <path d="M12 2v2"></path>
            <path d="M20.992 13a1 1 0 0 0 .97-1.274 10.284 10.284 0 0 0-19.923 0A1 1 0 0 0 3 13z"></path>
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

export default PaidTimeOffCard;
