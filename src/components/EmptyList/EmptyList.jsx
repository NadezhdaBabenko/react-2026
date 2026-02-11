import styles from "./EmptyList.module.scss";
import noProjectsImg from "../../assets/no-projects.png";

export default function EmptyList({ setIsCreating }) {
  function createNewProject() {
    setIsCreating(true);
  }

  return (
    <div className={styles["empty-list"]}>
      <img
        className={styles["empty-list__img"]}
        src={noProjectsImg}
        alt="No projects"
      />
      <p className={styles["empty-list__title"]}>No project selected</p>
      <p className={styles["empty-list__text"]}>
        Select a project or get started with a new one
      </p>
      <button
        onClick={createNewProject}
        className={styles["empty-list__button"]}
      >
        Create new project
      </button>
    </div>
  );
}
