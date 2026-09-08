import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import useDocumentTitle from "../../hooks/useDocumentTitle";
import styles from "./LoginPage.module.css";

function LoginPage() {
  useDocumentTitle("Login | Dashboard");

  const auth = useContext(AuthContext);

  const handleLogin: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get("loginId") as string;
    const password = formData.get("password") as string;
    const rememberMe = formData.get("rememberMe");

    if (email !== "" && password !== "") {
      auth!.loginAction({ email, password }, Boolean(rememberMe));
      return;
    }
  };
  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginSection}>
        <div className={styles.loginHeader}>
          <h2>Login</h2>
        </div>
        <div className={styles.LoginInfo}>All fields are required</div>
        <form className={styles.form} onSubmit={handleLogin}>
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
          <div className={styles.inputSection2Col}>
            <div className={styles.rememberMeContainer}>
              <label htmlFor="rememberMe">Remember Me</label>
              <input
                type="checkbox"
                id="rememberMe"
                name="rememberMe"
                defaultChecked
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
