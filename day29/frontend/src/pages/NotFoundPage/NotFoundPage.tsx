import useDocumentTitle from "../../hooks/useDocumentTitle";
import styles from "./NotFoundPage.module.css";

function NotFoundPage() {
  useDocumentTitle("404 | Page not found");
  return <div className={styles.content}>Page Not Found</div>;
}

export default NotFoundPage;
