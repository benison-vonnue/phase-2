import styles from "./SickLeaveCard.module.css";

interface Props {
  data: {
    used: number;
    total: number;
  };
}
const SickLeaveCard = ({ data }: Props) => {
  return (
    <article className={styles.card}>
      <div className={styles.cardHeadingContainer}>
        <div className={styles.cardHeading}>Sick Leave</div>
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
            <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"></path>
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

export default SickLeaveCard;
