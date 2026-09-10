import styles from "./LoadingBalanceCard.module.css";

const LoadingBalanceCard = () => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.cardHeaderLeft}></div>
        <div className={styles.cardHeaderRight}></div>
      </div>
      <div className={styles.cardContent}></div>
      <div className={styles.progressBar}></div>
      <div className={styles.cardFooter}>
        <div className={styles.cardFooterLeft}></div>
        <div className={styles.cardFooterRight}></div>
      </div>
    </div>
  );
};

export default LoadingBalanceCard;
