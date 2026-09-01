import useDocumentTitle from "../../hooks/useDocumentTitle";
import styles from "./ProfilePage.module.css";

function ProfilePage() {
  useDocumentTitle("Profile | Dashboard");
  return (
    <section>
      <div className={styles.profileHeader}>
        <h2>Profile</h2>
      </div>
      <div className={styles.profileContent}>
        <img
          className={styles.image}
          src="https://i.pravatar.cc/300"
          alt="avatar image"
        />
        <div>arjun_24</div>
      </div>
    </section>
  );
}

export default ProfilePage;
