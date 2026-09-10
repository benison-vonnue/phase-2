import styles from "./StatusSpan.module.css";

interface Props {
  status: "Approved" | "Pending" | "Rejected";
}

const PendingSpan = () => {
  return <span className={styles.pending}>Pending</span>;
};

const ApprovedSpan = () => {
  return <span className={styles.approved}>Approved</span>;
};

const RejectedSpan = () => {
  return <span className={styles.rejected}>Rejected</span>;
};

const StatusSpan = ({ status }: Props) => {
  switch (status) {
    case "Approved":
      return <ApprovedSpan />;
    case "Pending":
      return <PendingSpan />;
    case "Rejected":
      return <RejectedSpan />;
  }
};

export default StatusSpan;
