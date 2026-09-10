import styles from "./TypeSpan.module.css";

interface Props {
  type: "Paid Time Off" | "Sick Leave" | "Casual Leave" | "Unpaid Leave";
}

const PaidLeaveSpan = () => {
  return <span className={styles.paidLeave}>Paid Time Off</span>;
};

const SickLeaveSpan = () => {
  return <span className={styles.sickLeave}>Sick Leave</span>;
};

const CasualLeaveSpan = () => {
  return <span className={styles.casualLeave}>Casual Leave</span>;
};

const UnpaidLeaveSpan = () => {
  return <span className={styles.unpaidLeave}>Unpaid Leave</span>;
};

const TypeSpan = ({ type }: Props) => {
  switch (type) {
    case "Paid Time Off":
      return <PaidLeaveSpan />;
    case "Sick Leave":
      return <SickLeaveSpan />;
    case "Casual Leave":
      return <CasualLeaveSpan />;
    case "Unpaid Leave":
      return <UnpaidLeaveSpan />;
  }
};

export default TypeSpan;
