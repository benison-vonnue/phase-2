import styles from "./StatusBar.module.css";

interface StatusBarProps {
  status: string;
}

interface StyleObject {
  color: string;
  borderColor: string;
}

function StatusBar({ status }: StatusBarProps) {
  const style: StyleObject = { color: "#1750fc", borderColor: "#5c8fff" };
  switch (status) {
    case "completed":
      style.color = "#009966";
      style.borderColor = "#A4F4CF";
      break;
    case "paused":
      style.color = "#BB4D00";
      style.borderColor = "#FEE685";
      break;
  }
  return (
    <div className={styles.statusBar} style={style}>
      {status}
    </div>
  );
}

export default StatusBar;
