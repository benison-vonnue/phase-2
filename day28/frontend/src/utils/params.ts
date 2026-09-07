import type { FilterOptions } from "../types/filter.types";

export const generateParamsObj = (params?: FilterOptions) => {
  const paramObj: Partial<FilterOptions> = {};
  if (!params) {
    return paramObj;
  }
  if (params.priority !== "") {
    paramObj["priority"] = params.priority;
  }
  if (params.search !== "") {
    paramObj.search = params.search;
  }

  if (params.sortBy !== "") {
    paramObj.sortBy = params.sortBy;
    paramObj.sortDirection = params.sortDirection;
  }

  if (params.status !== "") {
    paramObj.status = params.status;
  }

  return paramObj;
};
