import type { FilterOptions } from "../types/filter.types";
import type { Issue } from "../types/index.types";

function filterSearch(filterValue: string, value: Issue[]): Issue[] {
  return value.filter((each) => {
    const regex = new RegExp(filterValue.toLowerCase());
    return regex.test(each.title.toLowerCase());
  });
}

function filterPriority(filterValue: string, value: Issue[]): Issue[] {
  return value.filter((each) => each.priority === filterValue);
}

function filterStatus(filterValue: string, value: Issue[]): Issue[] {
  return value.filter((each) => each.status === filterValue);
}

function sortByTime(sortDirection: "asc" | "desc", value: Issue[]) {
  switch (sortDirection) {
    case "desc":
      value.sort(
        (a, b) => new Date(a.time).getTime() - new Date(b.time).getTime(),
      );
      break;
    default:
      value.sort(
        (a, b) => new Date(b.time).getTime() - new Date(a.time).getTime(),
      );
  }
}

function sortByPriority(sortDirection: "asc" | "desc", value: Issue[]) {
  const getPriority = {
    low: 1,
    medium: 2,
    high: 3,
  };

  switch (sortDirection) {
    case "asc":
      value.sort(
        (a, b) =>
          getPriority[a.priority as "low" | "medium" | "high"] -
          getPriority[b.priority as "low" | "medium" | "high"],
      );
      break;
    case "desc":
      value.sort(
        (a, b) =>
          getPriority[b.priority as "low" | "medium" | "high"] -
          getPriority[a.priority as "low" | "medium" | "high"],
      );
      break;
  }
}

function sortByStatus(sortDirection: "asc" | "desc", value: Issue[]) {
  const getStatus = {
    open: 1,
    completed: 2,
  };

  switch (sortDirection) {
    case "asc":
      value.sort(
        (a, b) =>
          getStatus[a.status as "open" | "completed"] -
          getStatus[b.status as "open" | "completed"],
      );
      break;
    case "desc":
      value.sort(
        (a, b) =>
          getStatus[b.status as "open" | "completed"] -
          getStatus[a.status as "open" | "completed"],
      );
      break;
  }
}

function sortData(
  sortOpts: Pick<FilterOptions, "sortBy" | "sortDirection">,
  value: Issue[],
): Issue[] {
  switch (sortOpts.sortBy) {
    case "date_time":
      sortByTime(sortOpts.sortDirection, value);
      break;

    case "priority":
      sortByPriority(sortOpts.sortDirection, value);
      break;
    case "status":
      sortByStatus(sortOpts.sortDirection, value);
      break;
  }
  return value;
}

export function filterData(opts: FilterOptions, value: Issue[]) {
  let result = value;
  if (opts.search !== "") {
    result = filterSearch(opts.search, result);
  }
  if (opts.priority !== "") {
    result = filterPriority(opts.priority, result);
  }
  if (opts.status !== "") {
    result = filterStatus(opts.status, result);
  }
  if (opts.sortBy !== "") {
    result = sortData(
      { sortBy: opts.sortBy, sortDirection: opts.sortDirection },
      result,
    );
  }
  return result;
}
