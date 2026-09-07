import styles from "./ErrorState.module.css";

function ErrorState({ message }: { message: string }) {
  return <span className={styles.error}>{message}</span>;
}

export default ErrorState;
