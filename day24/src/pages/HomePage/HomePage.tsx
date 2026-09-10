import BalanceSection from "../../components/BalanceSection";
import ErrorState from "../../components/ErrorState";
import HeaderSection from "../../components/HeaderSection";
import LeaveSection from "../../components/LeaveSection";
import { useLeaveData } from "../../context/LeaveDataContext";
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
