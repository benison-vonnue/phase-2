import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type PropsWithChildren,
  type SetStateAction,
} from "react";
import type { FilterState, Leave } from "../types";
import { filterFunction } from "../utils/filter";

export const seedLeaves: Leave[] = [
  {
    id: "78506d33-cff8-4f35-af75-843eda63dc1c",
    type: "Paid Time Off",
    startDate: "2026-10-09",
    endDate: "2026-10-12",
    reason: "Pilgrimage visit to Vatican City with family",
    status: "Approved",
    submissionDate: "2026-09-01",
  },
  {
    id: "a3e91f04-8b63-4921-9a1c-5d18bf0a4e81",
    type: "Sick Leave",
    startDate: "2026-10-15",
    endDate: "2026-10-16",
    reason: "Severe fever and doctor-advised bed rest",
    status: "Approved",
    submissionDate: "2026-10-15",
  },
  {
    id: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    type: "Casual Leave",
    startDate: "2026-10-22",
    endDate: "2026-10-22",
    reason: "Personal errands and home maintenance",
    status: "Pending",
    submissionDate: "2026-10-05",
  },
  {
    id: "9c8b3e1a-2d4f-4a6c-8e0b-7f1a3c5d7e9f",
    type: "Unpaid Leave",
    startDate: "2026-11-01",
    endDate: "2026-11-10",
    reason: "Extended personal sabbatical for travel",
    status: "Rejected",
    submissionDate: "2026-08-20",
  },
  {
    id: "1d2e3f4a-5b6c-7d8e-9f0a-1b2c3d4e5f6a",
    type: "Casual Leave",
    startDate: "2026-11-18",
    endDate: "2026-11-19",
    reason: "Attending a family wedding ceremony",
    status: "Pending",
    submissionDate: "2026-10-08",
  },
];

interface LeaveDataContextType {
  isLoading: boolean;
  error: string | undefined;
  data: Leave[];
  addLeave: Function;
  getLeave: Function;
  deleteLeave: Function;
  fetchLeaveRequestAllCount: Function;
  fetchLeaveRequestPaidCount: Function;
  fetchLeaveRequestSickCount: Function;
  fetchLeaveRequestCasualCount: Function;
  fetchLeaveRequestUnpaidCount: Function;
  fetchLeaveRequestApprovedCount: Function;
  fetchLeaveRequestPendingCount: Function;
  fetchLeaveRequestRejectedCount: Function;
  filterState: FilterState;
  setFilterState: Dispatch<SetStateAction<FilterState>>;
  retryFunction: Function;
}

export const LeaveDataContext = createContext<LeaveDataContextType | undefined>(
  undefined,
);

const LeaveDataContextProvider = ({ children }: PropsWithChildren) => {
  const [data, setData] = useState<Leave[]>(seedLeaves);
  const [filterState, setFilterState] = useState<FilterState>({
    status: "All",
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | undefined>(
    "Failed to load leave data. The server returned an unexpected error.",
  );
  function addLeave(request: Leave) {
    setData((prev) => [...prev, request]);
  }
  function getLeave(id: string) {
    return data.find((each) => each.id === id);
  }
  function deleteLeave(id: string) {
    setData((prev) => prev.filter((each) => each.id !== id));
  }
  function fetchLeaveRequestAllCount() {
    return data.length;
  }
  function fetchLeaveRequestPaidCount() {
    return {
      used: data.filter(
        (each) => each.type === "Paid Time Off" && each.status === "Approved",
      ).length,
      total: 20,
    };
  }
  function fetchLeaveRequestSickCount() {
    return {
      used: data.filter(
        (each) => each.type === "Sick Leave" && each.status === "Approved",
      ).length,
      total: 10,
    };
  }
  function fetchLeaveRequestCasualCount() {
    return {
      used: data.filter(
        (each) => each.type === "Casual Leave" && each.status === "Approved",
      ).length,
      total: 7,
    };
  }
  function fetchLeaveRequestUnpaidCount() {
    return {
      used: data.filter(
        (each) => each.type === "Unpaid Leave" && each.status === "Approved",
      ).length,
      total: 30,
    };
  }
  function fetchLeaveRequestApprovedCount() {
    return data.filter((each) => each.status === "Approved").length;
  }
  function fetchLeaveRequestPendingCount() {
    return data.filter((each) => each.status === "Pending").length;
  }
  function fetchLeaveRequestRejectedCount() {
    return data.filter((each) => each.status === "Rejected").length;
  }
  function retryFunction() {
    setError(undefined);
  }
  const filteredData = filterFunction(data, filterState);

  setTimeout(() => {
    setIsLoading(false);
  }, 700);
  return (
    <LeaveDataContext
      value={{
        isLoading,
        error,
        data: filteredData,
        addLeave,
        getLeave,
        deleteLeave,
        fetchLeaveRequestAllCount,
        fetchLeaveRequestPaidCount,
        fetchLeaveRequestSickCount,
        fetchLeaveRequestCasualCount,
        fetchLeaveRequestUnpaidCount,
        fetchLeaveRequestApprovedCount,
        fetchLeaveRequestPendingCount,
        fetchLeaveRequestRejectedCount,
        filterState,
        setFilterState,
        retryFunction,
      }}
    >
      {children}
    </LeaveDataContext>
  );
};

export const useLeaveData = () => {
  return useContext(LeaveDataContext);
};

export default LeaveDataContextProvider;
