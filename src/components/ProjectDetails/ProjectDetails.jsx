import { useLayout } from "../../store/LayoutContext.jsx";

import Tasks from "../Tasks/Tasks";
import styles from "./ProjectDetails.module.scss";

export default function ProjectDetails() {
  const { deleteProject, selectedProject } = useLayout();

  return (
    <div className={styles.projectDetails}>
      <div className={styles.projectDetails__header}>
        <p className={styles.projectDetails__title}>{selectedProject.title}</p>
        <button
          onClick={deleteProject}
          className={styles.projectDetails__button}
        >
          Delete
        </button>
      </div>

      <p className={styles.projectDetails__date}>{selectedProject.date}</p>
      <p className={styles.projectDetails__description}>
        {selectedProject.description}
      </p>
      <Tasks />
    </div>
  );
}
