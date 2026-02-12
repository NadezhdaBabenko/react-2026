import styles from "./Layout.module.scss";

import Main from "../Main/Main";
import SideBar from "../SideBar/SideBar";

export default function Layout() {
  return (
    <div className={styles.layout}>
      <SideBar />
      <Main />
    </div>
  );
}
