import styles from "./EmptyState.module.css";

interface EmptyStateProps {
  content?: string;
}

function EmptyState({ content = "No issue found" }: EmptyStateProps) {
  return <div className={styles.emptyState}>{content}</div>;
}

export default EmptyState;
