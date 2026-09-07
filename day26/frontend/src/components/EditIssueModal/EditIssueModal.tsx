import type React from "react";
import styles from "./EditIssueModal.module.css";
import type { Issue } from "../../types/index.types";
import { useState } from "react";
import { issueSchema } from "../../schemas/issues.schemas";
import type { ZodError } from "zod";
import ErrorState from "../common/ErrorState";

interface EditIssueModalProps {
  data: Issue;
  setOpenEditIssueModal: React.Dispatch<React.SetStateAction<boolean>>;
  setData: React.Dispatch<React.SetStateAction<Issue[]>>;
}
interface ErrorObject {
  title: string;
  createdBy: string;
  tags: string;
  dueDate: string;
}
function EditIssueModal({
  data,
  setOpenEditIssueModal,
  setData,
}: EditIssueModalProps) {
  const [errorObject, setErrorObject] = useState<ErrorObject>({
    title: "",
    createdBy: "",
    tags: "",
    dueDate: "",
  });
  function handleExit() {
    setOpenEditIssueModal((prevState) => !prevState);
  }

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const title = formData.get("title") as string;
    const priority = formData.get("priority") as string;
    const createdBy = formData.get("createdBy") as string;
    const tagsString = formData.get("tags") as string;
    const status = formData.get("status") as string;
    const dueDateString = formData.get("dueDate") as string;

    const dueDate = new Date(dueDateString).toString();

    const tags = String(tagsString)
      .split(",")
      .map((each) => each.trim());

    const issue: Issue = {
      id: crypto.randomUUID(),
      title,
      priority,
      createdBy,
      tags,
      status,
      dueDate,
      time: new Date(Date.now()).toString(),
    };

    try {
      issueSchema.parse(issue);
    } catch (err) {
      const message = (err as ZodError).issues;
      const obj: ErrorObject = {
        title: "",
        createdBy: "",
        tags: "",
        dueDate: "",
      };

      console.log(message, issue.status);
      message.map((issue) => {
        if (issue.path[0] === "title") {
          obj.title = issue.message;
        }
        if (issue.path[0] === "createdBy") {
          obj.createdBy = issue.message;
        }
        if (issue.path[0] === "tags") {
          obj.tags = issue.message;
        }
        if (issue.path[0] === "dueDate") {
          obj.dueDate = issue.message;
        }
      });

      setErrorObject((prevState) => ({
        ...prevState,
        ...obj,
      }));

      return;
    }

    setData((prevState) => {
      const item = prevState.find((each) => each.id === data.id);

      if (!item) {
        return prevState;
      }

      item.title = title;
      item.priority = priority;
      item.createdBy = createdBy;
      item.tags = tags;
      item.status = status;
      item.dueDate = dueDate;

      return [...prevState];
    });

    handleExit();
  };
  return (
    <div className={styles.modalContainer}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <h2>Edit Issue</h2>
          <button className={styles.exitBtn} onClick={handleExit}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708" />
            </svg>
          </button>
        </div>
        <div className={styles.modalInfo}>All fields are required</div>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputSection1Col}>
            <div className={styles.inputContainer}>
              <label htmlFor="title">Title</label>
              <input
                id="title"
                name="title"
                placeholder="e.g. Unable to sign in"
                defaultValue={data.title}
              />
              {errorObject.title !== "" && (
                <ErrorState message={errorObject.title} />
              )}
            </div>
          </div>
          <div className={styles.inputSection2Col}>
            <div className={styles.inputContainer}>
              <label htmlFor="priority">Priority</label>
              <select
                id="priority"
                name="priority"
                defaultValue={data.priority}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className={styles.inputContainer}>
              <label htmlFor="createdBy">Raised By</label>

              <input
                id="createdBy"
                name="createdBy"
                placeholder="rahul_dev"
                defaultValue={data.createdBy}
              />
              {errorObject.createdBy !== "" && (
                <ErrorState message={errorObject.createdBy} />
              )}
            </div>
          </div>
          <div className={styles.inputSection1Col}>
            <div className={styles.inputContainer}>
              <label htmlFor="tags">Tags</label>
              <input
                id="tags"
                name="tags"
                placeholder="e.g. bug, frontend, ui/ux"
                defaultValue={data.tags}
              />
              {errorObject.tags !== "" && (
                <ErrorState message={errorObject.tags} />
              )}
            </div>
          </div>
          <div className={styles.inputSection2Col}>
            <div className={styles.inputContainer}>
              <label htmlFor="status">Status</label>
              <select id="status" name="status" defaultValue={data.status}>
                <option value="open">Open</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className={styles.inputContainer}>
              <label htmlFor="dueDate">Due Date</label>
              <input
                id="dueDate"
                name="dueDate"
                placeholder="e.g. bug, frontend, ui/ux"
                type="date"
                defaultValue={new Date(data.dueDate).toLocaleDateString(
                  "en-CA",
                )}
              />
              {errorObject.dueDate !== "" && (
                <ErrorState message={errorObject.dueDate} />
              )}
            </div>
          </div>
          <div className={styles.submitBtnContainer}>
            <button type="submit">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditIssueModal;
