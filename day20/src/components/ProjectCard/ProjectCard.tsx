import Avatar from "../common/Avatar";
import styles from "./ProjectCard.module.css";

function ProjectCard() {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div>Date</div>
        <div className={styles.statusBar}>status</div>
      </div>
      <div>
        <h3>Project Title</h3>
        <p>Some description</p>
      </div>
      <div className={styles.progressBarContainer}>
        <div className={styles.progressBar}>
          <div className={styles.progress} style={{ width: "40%" }}></div>
        </div>
        <div>40%</div>
      </div>
      <div className={styles.cardFooter}>
        <Avatar />
        <div className={styles.tagContainer}>
          <div className={styles.tag}>Tag</div>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
