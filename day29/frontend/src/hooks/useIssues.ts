import { useContext, useEffect, useState } from "react";
import type { FetchStatusObject, Issue } from "../types/index.types";
import { useNavigate } from "react-router";
import { fetchIssues } from "../utils/fetch";
import type { FilterOptions } from "../types/filter.types";
import useDebounce from "./useDebounce";
import { generateParamsObj } from "../utils/params";
import { AuthContext } from "../context/AuthContext";

function useIssues() {
  const [fetchStatus, setFetchStatus] = useState<FetchStatusObject<Issue[]>>({
    isLoading: true,
    message: "Loading",
    data: [],
  });
  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    search: "",
    priority: "",
    status: "",
    sortBy: "",
    sortDirection: "asc",
  });

  const debouncedFilters = useDebounce(filterOptions, 300);

  const navigate = useNavigate();

  const auth = useContext(AuthContext);

  const getIssue = async (paramsState?: FilterOptions) => {
    try {
      const params = generateParamsObj(paramsState);

      const resp = await fetchIssues({
        params,
        token: auth!.userToken as string,
      });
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
    getIssue(debouncedFilters);
  }, [debouncedFilters]);

  const [openAddIssueModal, setOpenAddIssueModal] = useState(false);
  const [openFilterMenu, setOpenFilterMenu] = useState(false);

  return {
    fetchStatus,
    openAddIssueModal,
    setOpenAddIssueModal,
    openFilterMenu,
    setOpenFilterMenu,
    debouncedFilters,
    setFilterOptions,
    getIssue,
  };
}

export default useIssues;
