import FilterMenu from "../FilterMenu";
import RequestList from "../RequestList";
import styles from "./LeaveSection.module.css";

const LeaveSection = () => {
  return (
    <section className={styles.leaveSection}>
      <FilterMenu />
      <RequestList />
    </section>
  );
};

export default LeaveSection;
