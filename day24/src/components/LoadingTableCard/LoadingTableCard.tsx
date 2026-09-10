import styles from "./LoadingTableCard.module.css";

const LoadingTableCard = () => {
  return (
    <tr className={styles.tableRow}>
      <td className={styles.tableData}>
        <span className={styles.tableContent}></span>
      </td>
      <td className={styles.tableData}>
        <span className={styles.tableContent}></span>
      </td>
      <td className={styles.tableData}>
        <span className={styles.tableContent}></span>
      </td>
      <td className={styles.tableData}>
        <span className={styles.tableContent}></span>
      </td>
      <td className={styles.tableData}>
        <span className={styles.tableContent}></span>
      </td>
      <td className={styles.tableData}>
        <span className={styles.tableContent}></span>
      </td>
      <td className={styles.tableData}>
        <span className={styles.tableContent}></span>
      </td>
    </tr>
  );
};

export default LoadingTableCard;
