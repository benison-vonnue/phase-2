import EmptyState from "../common/EmptyState";
import IssueCard from "../IssueCard";
import styles from "./IssueSection.module.css";
import FilterMenu from "../FilterMenu";
import { filterData } from "../../utils/filter";
import AddIssueModal from "../AddIssueModal";
import useIssues from "../../hooks/useIssues";

function IssueSection() {
  const {
    fetchStatus,
    openAddIssueModal,
    setOpenAddIssueModal,
    setOpenFilterMenu,
    openFilterMenu,
    setFilterOptions,
    debouncedFilters,
    getIssue,
    setData,
  } = useIssues();

  const filteredData = filterData(debouncedFilters, [...fetchStatus.data]);
  return (
    <>
      {fetchStatus.isLoading ? (
        <>
          <div>{fetchStatus.message}</div>
          {fetchStatus.message !== "Loading" && (
            <button onClick={() => getIssue()}>Try Again</button>
          )}
        </>
      ) : (
        <>
          {openAddIssueModal && (
            <AddIssueModal
              setOpenAddIssueModal={setOpenAddIssueModal}
              setData={setData}
            />
          )}
          <section>
            <div className={styles.issueSectionHeader}>
              <div className={styles.issueSectionHeaderLeftContainer}>
                <h2>Issues</h2>
                <button
                  className={styles.addBtn}
                  onClick={() => setOpenAddIssueModal((val) => !val)}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" />
                    <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
                  </svg>
                </button>
              </div>
              <button onClick={() => setOpenFilterMenu((val) => !val)}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="36"
                  height="36"
                  fill="currentColor"
                  className="bi bi-filter"
                  viewBox="0 0 16 16"
                >
                  <path d="M6 10.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5m-2-3a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5m-2-3a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11a.5.5 0 0 1-.5-.5" />
                </svg>
              </button>
            </div>
            {openFilterMenu && (
              <FilterMenu
                filterOptions={debouncedFilters}
                setFilterOptions={setFilterOptions}
              />
            )}
            {!filteredData.length && <EmptyState />}
            <div className={styles.issueSectionContainer}>
              {filteredData.map((each) => (
                <IssueCard data={each} setData={setData} key={each.id} />
              ))}
            </div>
          </section>
        </>
      )}
    </>
  );
}

export default IssueSection;
