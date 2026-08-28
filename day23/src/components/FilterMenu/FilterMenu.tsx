import type React from "react";
import type {
  FilterOptions,
  Priority,
  SortBy,
  SortDirection,
  Status,
} from "../../types/filter.types";
import styles from "./FilterMenu.module.css";
import { useRef } from "react";

interface FilterMenuProps {
  filterOptions: FilterOptions;
  setFilterOptions: React.Dispatch<React.SetStateAction<FilterOptions>>;
}

function FilterMenu({ filterOptions, setFilterOptions }: FilterMenuProps) {
  const searchRef = useRef<HTMLInputElement>(null);
  const priorityRef = useRef<HTMLOptionElement>(null);
  const statusRef = useRef<HTMLOptionElement>(null);
  const sortByRef = useRef<HTMLOptionElement>(null);
  const sortDirectionRef = useRef<HTMLOptionElement>(null);

  const handleSearch: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    setFilterOptions((prevState: FilterOptions) => ({
      ...prevState,
      search: e.target.value,
    }));
  };

  const handlePriority: React.ChangeEventHandler<HTMLSelectElement> = (e) => {
    setFilterOptions((prevState: FilterOptions) => ({
      ...prevState,
      priority: e.target.value as Priority,
    }));
  };

  const handleStatus: React.ChangeEventHandler<HTMLSelectElement> = (e) => {
    setFilterOptions((prevState: FilterOptions) => ({
      ...prevState,
      status: e.target.value as Status,
    }));
  };

  const handleSortBy: React.ChangeEventHandler<HTMLSelectElement> = (e) => {
    setFilterOptions((prevState: FilterOptions) => ({
      ...prevState,
      sortBy: e.target.value as SortBy,
    }));
  };

  const handleSortDirection: React.ChangeEventHandler<HTMLSelectElement> = (
    e,
  ) => {
    setFilterOptions((prevState: FilterOptions) => ({
      ...prevState,
      sortDirection: e.target.value as SortDirection,
    }));
  };

  const handleReset: React.ChangeEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    if (searchRef.current) {
      searchRef.current.value = "";
    }
    if (priorityRef.current) {
      priorityRef.current.selected = true;
    }
    if (statusRef.current) {
      statusRef.current.selected = true;
    }
    if (sortByRef.current) {
      sortByRef.current.selected = true;
    }
    if (sortDirectionRef.current) {
      sortDirectionRef.current.selected = true;
    }
    setFilterOptions((prevState) => {
      return {
        ...prevState,
        search: "",
        priority: "",
        status: "",
        sortBy: "",
        sortDirection: "asc",
      };
    });
  };

  return (
    <div className={styles.filterMenu}>
      <form className={styles.form} onReset={handleReset}>
        <div className={styles.container}>
          <div className={styles.filterInputContainer}>
            <div className={styles.inputContainer}>
              <label>Search</label>
              <input
                className={styles.input}
                ref={searchRef}
                onChange={handleSearch}
              />
            </div>
            <div className={styles.inputContainer}>
              <label>Priority</label>
              <select
                className={styles.input}
                defaultValue={filterOptions.priority}
                onChange={handlePriority}
              >
                <option value="" ref={priorityRef}>
                  Select Priority
                </option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className={styles.inputContainer}>
              <label>Status</label>
              <select
                className={styles.input}
                defaultValue={filterOptions.priority}
                onChange={handleStatus}
              >
                <option value="" ref={statusRef}>
                  Select Status
                </option>
                <option value="open">Open</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
          <div className={styles.sortInputContainer}>
            <div className={styles.inputContainer}>
              <label>Sort By</label>
              <select
                className={styles.input}
                defaultValue={""}
                onChange={handleSortBy}
              >
                <option value="" ref={sortByRef}>
                  Select Field
                </option>
                <option value="date_time">Date & Time</option>
                <option value="priority">Priority</option>
                <option value="status">Status</option>
              </select>
            </div>
            <div className={styles.inputContainer}>
              <label>Sort Direction</label>
              <select
                className={styles.input}
                defaultValue={"asc"}
                onChange={handleSortDirection}
              >
                <option value="asc" ref={sortDirectionRef}>
                  Ascending
                </option>
                <option value="desc">Descending</option>
              </select>
            </div>
          </div>
        </div>
        <button className={styles.resetBtn} type="reset">
          Reset
        </button>
      </form>
    </div>
  );
}

export default FilterMenu;
