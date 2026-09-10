import useLeaveData from "../../../hooks/useLeaveData";
import LoadingBalanceCard from "../../ui/LoadingBalanceCard";
import CasualLeaveCard from "../CasualLeaveCard";
import PaidTimeOffCard from "../PaidTimeOffCard";
import SickLeaveCard from "../SickLeaveCard";
import UnpaidLeaveCard from "../UnpaidLeaveCard";
import styles from "./BalanceSection.module.css";

const BalanceSection = () => {
  const leave = useLeaveData();
  if (!leave) throw new Error("Leave Data Context not Found");
  return (
    <section>
      <h3 className={styles.heading}>leave balances</h3>
      <div className={styles.cardContainer}>
        {leave.isLoading ? (
          <>
            <LoadingBalanceCard />
            <LoadingBalanceCard />
            <LoadingBalanceCard />
            <LoadingBalanceCard />
          </>
        ) : (
          <>
            <PaidTimeOffCard data={leave.fetchLeaveRequestPaidCount()} />
            <SickLeaveCard data={leave.fetchLeaveRequestSickCount()} />
            <CasualLeaveCard data={leave.fetchLeaveRequestCasualCount()} />
            <UnpaidLeaveCard data={leave.fetchLeaveRequestUnpaidCount()} />
          </>
        )}
      </div>
    </section>
  );
};

export default BalanceSection;
