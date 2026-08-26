import styles from "./Sidebar.module.css";

function Sidebar() {
  return (
    <aside>
      <div className={styles.sidebarContainer}>
        <div>Route 1</div>
        <span className={styles.divider}></span>
        <div>Route 2</div>
        <span className={styles.divider}></span>
        <div>Route 3</div>
        <span className={styles.divider}></span>
        <div>Route 4</div>
      </div>
    </aside>
  );
}

export default Sidebar;
