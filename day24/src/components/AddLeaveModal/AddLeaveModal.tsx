import { useState, type Dispatch, type SetStateAction } from "react";
import styles from "./AddLeaveModal.module.css";
import { useLeaveData } from "../../context/LeaveDataContext";
import { createLeaveRequestSchema } from "../../schemas";
import z from "zod";

interface Props {
  setOpenAddLeaveModal: Dispatch<SetStateAction<boolean>>;
}

interface ErrorState {
  type?: string;
  startDate?: string;
  endDate?: string;
  reason?: string;
}

const AddLeaveModal = ({ setOpenAddLeaveModal }: Props) => {
  const [errorState, setErrorState] = useState<ErrorState>();
  const leave = useLeaveData();
  if (!leave) throw new Error("Leave Context not found");

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const type = formData.get("type");
    const startDate = formData.get("startDate");
    const endDate = formData.get("endDate");
    const reason = formData.get("reason");

    const input = {
      type,
      startDate,
      endDate,
      reason,
    };

    const result = createLeaveRequestSchema.safeParse(input);

    if (!result.success) {
      let errorObj: ErrorState = {};
      const error = z.flattenError(result.error);
      errorObj.type = error.fieldErrors.type
        ? error.fieldErrors.type[0]
        : undefined;
      errorObj.startDate = error.fieldErrors.startDate
        ? error.fieldErrors.startDate[0]
        : undefined;
      errorObj.endDate = error.fieldErrors.endDate
        ? error.fieldErrors.endDate[0]
        : undefined;
      errorObj.reason = error.fieldErrors.reason
        ? error.fieldErrors.reason[0]
        : undefined;
      setErrorState(errorObj);
      return;
    }

    const { data } = result;

    leave.addLeave(data);

    setOpenAddLeaveModal(false);
  };
  return (
    <div className={styles.modalContainer}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>New Leave Request</h2>

          <button onClick={() => setOpenAddLeaveModal(false)}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
          </button>
        </div>
        <form className={styles.content} onSubmit={handleSubmit}>
          <div className={styles.singleInputRow}>
            <div className={styles.inputContainer}>
              <label>
                Leave Type <span className={styles.required}>*</span>
              </label>
              <select
                id="type"
                name="type"
                aria-invalid="false"
                defaultValue={""}
                style={{
                  border: errorState?.type ? "1px solid rgb(239, 68, 68)" : "",
                }}
              >
                <option value={""} disabled={true}>
                  Select Leave Type...
                </option>
                <option value="Paid Time Off">Paid Leave Off</option>
                <option value="Sick Leave">Sick Leave</option>
                <option value="Casual Leave">Casual Leave</option>
                <option value="Unpaid Leave">Unpaid Leave</option>
              </select>
              {errorState?.type && (
                <span className={styles.errorMessage}>{errorState.type}</span>
              )}
            </div>
          </div>
          <div className={styles.twoInputRow}>
            <div className={styles.inputContainer}>
              <label>
                Start Date <span className={styles.required}>*</span>
              </label>
              <input
                id="startDate"
                name="startDate"
                type="date"
                style={{
                  border: errorState?.startDate
                    ? "1px solid rgb(239, 68, 68)"
                    : "",
                }}
              />
              {errorState?.startDate && (
                <span className={styles.errorMessage}>
                  {errorState.startDate}
                </span>
              )}
            </div>
            <div className={styles.inputContainer}>
              <label>
                End Date <span className={styles.required}>*</span>
              </label>
              <input
                id="endDate"
                name="endDate"
                type="date"
                style={{
                  border: errorState?.endDate
                    ? "1px solid rgb(239, 68, 68)"
                    : "",
                }}
              />
              {errorState?.endDate && (
                <span className={styles.errorMessage}>
                  {errorState.endDate}
                </span>
              )}
            </div>
          </div>
          <div className={styles.oneInputRow}>
            <div className={styles.inputContainer}>
              <label>
                Reason <span className={styles.required}>*</span>
              </label>
              <textarea
                id="reason"
                name="reason"
                style={{
                  border: errorState?.reason
                    ? "1px solid rgb(239, 68, 68)"
                    : "",
                }}
              ></textarea>
              {errorState?.reason && (
                <span className={styles.errorMessage}>{errorState.reason}</span>
              )}
            </div>
          </div>
          <div className={styles.twoInputRow}>
            <button className={styles.btn} type="submit">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddLeaveModal;
