import type { FilterState, Leave } from "../types";

const filterByStatus = (data: Leave[], filterParams: FilterState) => {
  switch (filterParams.status) {
    case "All":
      return data;
    case "Approved":
      return data.filter((each) => each.status === "Approved");
    case "Pending":
      return data.filter((each) => each.status === "Pending");
    case "Rejected":
      return data.filter((each) => each.status === "Rejected");
  }
};

const filterBySearch = (data: Leave[], filterParams: FilterState) => {
  if (!filterParams.search) {
    return data;
  }
  const regex = RegExp(filterParams.search.toLowerCase());
  return data.filter((each) => regex.test(each.reason.toLowerCase()));
};

export const filterFunction = (data: Leave[], filterParams: FilterState) => {
  let filteredData: Leave[];
  filteredData = filterByStatus(data, filterParams);
  filteredData = filterBySearch(filteredData, filterParams);
  return filteredData;
};
