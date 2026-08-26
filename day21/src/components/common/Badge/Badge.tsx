import styles from "./Badge.module.css";

function Badge() {
  return (
    <>
      <img
        className={styles.badgeImg}
        src="https://picsum.photos/50"
        alt="Badge Image"
      />
    </>
  );
}

export default Badge;
