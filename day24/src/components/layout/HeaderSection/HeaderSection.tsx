import { useState } from "react";
import styles from "./HeaderSection.module.css";
import AddLeaveModal from "../../leave-request/AddLeaveModal";

const HeaderSection = () => {
  const [openAddLeaveModal, setOpenAddLeaveModal] = useState(false);
  return (
    <>
      {openAddLeaveModal && (
        <AddLeaveModal setOpenAddLeaveModal={setOpenAddLeaveModal} />
      )}
      <header className={styles.headerSection}>
        <div className={styles.leftSection}>
          <div className={styles.svg}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-calendar"
              style={{ color: "rgb(99, 102, 241)" }}
            >
              <path d="M8 2v3"></path>
              <path d="M16 2v3"></path>
              <rect x="3" y="3" width="18" height="18" rx="2"></rect>
              <path d="M3 9h18" />
            </svg>
          </div>
          <div className={styles.headerContainer}>
            <h1 className={styles.heading}>Leave Portal</h1>
            <h2 className={styles.subheading}>Trainees . Vonnue Innovations</h2>
          </div>
        </div>
        <div className={styles.rightSection}>
          <div className={styles.rightFirstSection}>
            <div className={styles.icon}>BA</div>
            <div>
              <div className={styles.profileName}>Benison Abraham</div>
              <div className={styles.profileDesignation}>
                Associate Developer Trainee
              </div>
            </div>
          </div>
          <button
            className={styles.addBtn}
            onClick={() => setOpenAddLeaveModal(true)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14"></path>
              <path d="M12 5v14"></path>
            </svg>
            <span className="hidden sm:inline">New Request</span>
            <span className="sm:hidden">New</span>
          </button>
        </div>
      </header>
    </>
  );
};

export default HeaderSection;
