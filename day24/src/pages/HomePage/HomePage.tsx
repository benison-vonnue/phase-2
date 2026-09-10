import HeaderSection from "../../components/layout/HeaderSection";
import BalanceSection from "../../components/leave-balance/BalanceSection";
import LeaveSection from "../../components/leave-request/LeaveSection";
import ErrorState from "../../components/ui/ErrorState";
import useLeaveData from "../../hooks/useLeaveData";
import styles from "./HomePage.module.css";

const HomePage = () => {
  const leave = useLeaveData();

  if (!leave) {
    throw new Error("Leave context not found");
  }
  return (
    <>
      <HeaderSection />
      <main className={styles.mainSection}>
        {leave.error ? <ErrorState content={leave.error} /> : <></>}
        <BalanceSection />
        <LeaveSection />
      </main>
    </>
  );
};

export default HomePage;
