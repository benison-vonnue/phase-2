import styles from "./Avatar.module.css";

function Avatar() {
  return (
    <>
      <img
        className={styles.avatarImg}
        src="https://picsum.photos/50"
        alt="Avatar Image"
      />
    </>
  );
}

export default Avatar;
