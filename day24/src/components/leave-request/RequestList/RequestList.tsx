import useLeaveData from "../../../hooks/useLeaveData";
import EmptyRequestList from "../../ui/EmptyRequestList";
import LoadingTableCard from "../../ui/LoadingTableCard";
import TableCard from "../TableCard";
import styles from "./RequestList.module.css";

const RequestList = () => {
  const leaveData = useLeaveData();
  const data = leaveData?.data;
  return (
    <>
      {!data ? (
        <div>Error</div>
      ) : !data.length ? (
        <EmptyRequestList />
      ) : (
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={styles.tableRow}>
                <th className={styles.tableHead}>Type</th>
                <th className={styles.tableHead}>Start</th>
                <th className={styles.tableHead}>End</th>
                <th className={styles.tableHead}>Days</th>
                <th className={styles.tableHead}>Reason</th>
                <th className={styles.tableHead}>Status</th>
                <th className={styles.tableHead}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaveData.isLoading ? (
                <>
                  <LoadingTableCard />
                  <LoadingTableCard />
                  <LoadingTableCard />
                  <LoadingTableCard />
                  <LoadingTableCard />
                </>
              ) : (
                <>
                  {data.map((each) => (
                    <TableCard data={each} key={each.id} />
                  ))}
                </>
              )}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default RequestList;
