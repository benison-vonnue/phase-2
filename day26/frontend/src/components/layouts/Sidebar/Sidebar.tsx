import { NavLink } from "react-router";
import styles from "./Sidebar.module.css";

function Sidebar() {
  return (
    <aside>
      <div className={styles.sidebarContainer}>
        <NavLink to={"/"}>Home</NavLink>
        <span className={styles.divider}></span>
        <NavLink to={"/issues"}>Issues</NavLink>
        <span className={styles.divider}></span>
        <NavLink to={"/projects"}>Projects</NavLink>
        <span className={styles.divider}></span>
        <NavLink to={"/profile"}>Profile</NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
