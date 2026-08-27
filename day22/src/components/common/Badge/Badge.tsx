import styles from "./Badge.module.css";
import low from "../../../assets/low.png";
import medium from "../../../assets/medium.png";
import high from "../../../assets/high.png";

function Badge({ priority }: { priority: string }) {
  const src = priority === "high" ? high : priority === "medium" ? medium : low;
  return (
    <>
      <img className={styles.badgeImg} src={src} alt="Badge Image" />
    </>
  );
}

export default Badge;
