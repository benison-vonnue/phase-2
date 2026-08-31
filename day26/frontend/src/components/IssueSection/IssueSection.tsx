import EmptyState from "../common/EmptyState";
import IssueCard from "../IssueCard";
import styles from "./IssueSection.module.css";
import { useEffect, useState } from "react";
import FilterMenu from "../FilterMenu";
import type { FilterOptions } from "../../types/filter.types";
import { filterData } from "../../utils/filter";
import AddIssueModal from "../AddIssueModal";
import { fetchIssues } from "../../utils/fetch";
import type { Issue } from "../../types/index.types";
import { useNavigate } from "react-router";

function IssueSection() {
  const [data, setData] = useState<Issue[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("Loading");

  const navigate = useNavigate();

  useEffect(() => {
    const getIssue = async () => {
      try {
        const resp = await fetchIssues();
        if (!resp.ok) {
          return;
        }
        const json = await resp.json();
        setData((json as { payload: Issue[] }).payload);
        setIsLoading(false);
      } catch (err) {
        if (err instanceof TypeError) {
          setMessage("Server Error. Try again later");
          return;
        }
        navigate("/404");
      }
    };

    getIssue();
  }, []);
  const [openAddIssueModal, setOpenAddIssueModal] = useState(false);
  const [openFilterMenu, setOpenFilterMenu] = useState(false);
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    search: "",
    priority: "",
    status: "",
    sortBy: "",
    sortDirection: "asc",
  });

  const filteredData = filterData(filterOptions, [...data]);

  return (
    <>
      {isLoading ? (
        <>
          <div>{message}</div>
          {message !== "Loading" && <a href="/issues">Try Again</a>}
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
                filterOptions={filterOptions}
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
