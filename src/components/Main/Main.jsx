import { useLayout } from "../../store/LayoutContext.jsx";

import styles from "./Main.module.scss";
import EmptyList from "../EmptyList/EmptyList";
import NewProject from "../NewProject/NewProject";
import ProjectDetails from "../ProjectDetails/ProjectDetails";

export default function Main() {
  const { state, selectedProject } = useLayout();

  return (
    <main className={styles.main}>
      {!state.isCreating && !state.showProjectDetails && <EmptyList />}
      {state.isCreating && <NewProject />}
      {selectedProject && !state.isCreating && <ProjectDetails />}
    </main>
  );
}
