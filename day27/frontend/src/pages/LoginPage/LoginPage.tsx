import useDocumentTitle from "../../hooks/useDocumentTitle";
import styles from "./LoginPage.module.css";

function LoginPage() {
  useDocumentTitle("Login | Dashboard");
  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginSection}>
        <div className={styles.loginHeader}>
          <h2>Login</h2>
        </div>
        <div className={styles.LoginInfo}>All fields are required</div>
        <form className={styles.form}>
          <div className={styles.inputSection1Col}>
            <div className={styles.inputContainer}>
              <label htmlFor="loginId">Username, Email Address, Phone</label>
              <input
                id="loginId"
                name="loginId"
                placeholder="Username, Email address or Phone"
              />
            </div>
          </div>
          <div className={styles.inputSection1Col}>
            <div className={styles.inputContainer}>
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Password"
              />
            </div>
          </div>
          <div className={styles.submitBtnContainer}>
            <button type="submit">Submit</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
