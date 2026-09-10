import { useLeaveData } from "../../context/LeaveDataContext";
import classNames from "../../utils/classNames";
import styles from "./FilterMenu.module.css";

const FilterMenu = () => {
  const leave = useLeaveData();
  if (!leave) {
    throw new Error("Leave context not found");
  }

  return (
    <div className={styles.filterMenu}>
      <div className={styles.filterBtnContainer}>
        <button
          className={classNames(
            styles.btn,
            leave.filterState.status === "All" ? styles.active : "",
          )}
          onClick={() =>
            leave.setFilterState((prev) => ({ ...prev, status: "All" }))
          }
        >
          All
          <span className={styles.btnSpan}>
            {`${leave.fetchLeaveRequestAllCount()}`}
          </span>
        </button>
        <button
          className={classNames(
            styles.btn,
            leave.filterState.status === "Pending" ? styles.active : "",
          )}
          onClick={() =>
            leave.setFilterState((prev) => ({ ...prev, status: "Pending" }))
          }
        >
          Pending
          <span className={styles.btnSpan}>
            {`${leave.fetchLeaveRequestPendingCount()}`}
          </span>
        </button>
        <button
          className={classNames(
            styles.btn,
            leave.filterState.status === "Approved" ? styles.active : "",
          )}
          onClick={() =>
            leave.setFilterState((prev) => ({ ...prev, status: "Approved" }))
          }
        >
          Approved
          <span className={styles.btnSpan}>
            {`${leave.fetchLeaveRequestApprovedCount()}`}
          </span>
        </button>
        <button
          className={classNames(
            styles.btn,
            leave.filterState.status === "Rejected" ? styles.active : "",
          )}
          onClick={() =>
            leave.setFilterState((prev) => ({ ...prev, status: "Rejected" }))
          }
        >
          Rejected
          <span className={styles.btnSpan}>
            {`${leave.fetchLeaveRequestRejectedCount()}`}
          </span>
        </button>
      </div>
      <div className={styles.searchContainer}>
        <span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ color: "rgb(100, 116, 139)" }}
            aria-hidden="true"
          >
            <path d="m21 21-4.34-4.34"></path>
            <circle cx="11" cy="11" r="8"></circle>
          </svg>
        </span>
        <input
          placeholder="Search by type or reason..."
          type="search"
          onChange={(e) =>
            leave.setFilterState((prev) => ({
              ...prev,
              search: e.target.value,
            }))
          }
        />
      </div>
    </div>
  );
};

export default FilterMenu;
