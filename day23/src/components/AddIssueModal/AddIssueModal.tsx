import type React from "react";
import styles from "./AddIssueModal.module.css";
import type { Issue } from "../../types/index.types";
import { useRef, useState } from "react";
import { issueSchema } from "../../schemas/issues.schemas";
import type { ZodError } from "zod";
import ErrorState from "../common/ErrorState";

interface AddIssueModalProps {
  setOpenAddIssueModal: React.Dispatch<React.SetStateAction<boolean>>;
  setData: React.Dispatch<React.SetStateAction<Issue[]>>;
}

interface ErrorObject {
  title: string;
  createdBy: string;
  tags: string;
  dueDate: string;
}

function AddIssueModal({ setOpenAddIssueModal, setData }: AddIssueModalProps) {
  const titleRef = useRef<HTMLInputElement>(null);
  const priorityRef = useRef<HTMLOptionElement>(null);
  const raisedByRef = useRef<HTMLInputElement>(null);
  const tagRef = useRef<HTMLInputElement>(null);
  const dueDateRef = useRef<HTMLInputElement>(null);

  const [errorObject, setErrorObject] = useState<ErrorObject>({
    title: "",
    createdBy: "",
    tags: "",
    dueDate: "",
  });

  function handleExit() {
    resetForm();
    setOpenAddIssueModal((prevState) => !prevState);
  }

  function resetForm() {
    if (titleRef.current) {
      titleRef.current.value = "";
    }
    if (priorityRef.current) {
      priorityRef.current.selected = true;
    }
    if (raisedByRef.current) {
      raisedByRef.current.value = "";
    }
    if (tagRef.current) {
      tagRef.current.value = "";
    }
  }

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const title = formData.get("title") as string;
    const priority = formData.get("priority") as string;
    const createdBy = formData.get("createdBy") as string;
    const tagsString = formData.get("tags") as string;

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
      status: "open",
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
    setData((prevState) => [issue, ...prevState]);

    handleExit();
  };
  return (
    <div className={styles.modalContainer}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <h2>New Issue</h2>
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
                ref={titleRef}
              />
              {errorObject.title !== "" && (
                <ErrorState message={errorObject.title} />
              )}
            </div>
          </div>
          <div className={styles.inputSection2Col}>
            <div className={styles.inputContainer}>
              <label htmlFor="priority">Priority</label>
              <select id="priority" name="priority" defaultValue={"low"}>
                <option value="low" ref={priorityRef}>
                  Low
                </option>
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
                ref={raisedByRef}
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
                ref={tagRef}
              />
              {errorObject.tags !== "" && (
                <ErrorState message={errorObject.tags} />
              )}
            </div>
          </div>
          <div className={styles.inputSection2Col}>
            <div className={styles.inputContainer}>
              <label htmlFor="dueDate">Due Date</label>
              <input id="dueDate" name="dueDate" ref={dueDateRef} type="date" />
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

export default AddIssueModal;
