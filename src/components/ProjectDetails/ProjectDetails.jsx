import Tasks from "../Tasks/Tasks";
import styles from "./ProjectDetails.module.scss";

export default function ProjectDetails({
  project,
  deleteProject,
  addTask,
  deleteTask,
}) {
  return (
    <div className={styles.projectDetails}>
      <div className={styles.projectDetails__header}>
        <p className={styles.projectDetails__title}>{project.title}</p>
        <button
          onClick={deleteProject}
          className={styles.projectDetails__button}
        >
          Delete
        </button>
      </div>

      <p className={styles.projectDetails__date}>{project.date}</p>
      <p className={styles.projectDetails__description}>
        {project.description}
      </p>
      <Tasks
        tasks={project.tasks}
        selectedProject={project}
        addTask={addTask}
        clearTask={deleteTask}
      />
    </div>
  );
}
