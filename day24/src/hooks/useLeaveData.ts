import { useContext } from "react";
import { LeaveDataContext } from "../context/LeaveDataContext";

const useLeaveData = () => {
  return useContext(LeaveDataContext);
};

export default useLeaveData;
