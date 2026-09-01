import { useEffect, useState } from "react";
import type { FetchStatusObject, Issue } from "../types/index.types";
import { useNavigate } from "react-router";
import { fetchIssues } from "../utils/fetch";
import type { FilterOptions } from "../types/filter.types";
import useDebounce from "./useDebounce";

function useIssues() {
  const [fetchStatus, setFetchStatus] = useState<FetchStatusObject<Issue[]>>({
    isLoading: true,
    message: "Loading",
    data: [],
  });

  const navigate = useNavigate();
  const getIssue = async () => {
    try {
      const resp = await fetchIssues();
      if (!resp.ok) {
        return;
      }
      const json = await resp.json();
      setFetchStatus({
        isLoading: false,
        message: "Success",
        data: (json as { payload: Issue[] }).payload,
      });
    } catch (err) {
      if (err instanceof TypeError) {
        setFetchStatus((prev) => ({
          ...prev,
          message: "Server Error. Please try again later",
        }));
        return;
      }
      navigate("/404");
    }
  };

  useEffect(() => {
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

  const debouncedFilters = useDebounce(filterOptions, 300);

  const setData = (callback: (params: Issue[]) => Issue[]) => {
    const newState = callback(fetchStatus.data);
    setFetchStatus((prev) => ({
      ...prev,
      data: newState,
    }));
  };

  return {
    fetchStatus,
    openAddIssueModal,
    setOpenAddIssueModal,
    openFilterMenu,
    setOpenFilterMenu,
    debouncedFilters,
    setFilterOptions,
    setData,
    getIssue,
  };
}

export default useIssues;
