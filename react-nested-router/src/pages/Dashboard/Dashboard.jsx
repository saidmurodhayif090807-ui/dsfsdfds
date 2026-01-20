import { Link, Outlet } from "react-router-dom";
import styles from "./dashboard.module.scss";

function Dashboard() {
  return (
    <div className={styles.dashboard}>
      <h2>Dashboard</h2>

      <nav className={styles.nav}>
        <Link to="profile">Profile</Link>
        <Link to="settings">Settings</Link>
      </nav>

      <Outlet />
    </div>
  );
}

export default Dashboard;
