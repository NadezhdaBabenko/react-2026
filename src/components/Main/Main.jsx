import styles from "./Main.module.scss";
import EmptyList from "../EmptyList/EmptyList";
import NewProject from "../NewProject/NewProject";
import ProjectDetails from "../ProjectDetails/ProjectDetails";

export default function Main({
  isCreating,
  setIsCreating,
  addProject,
  deleteProject,
  showProjectDetails,
  selectedProject,
  addTask,
  deleteTask,
}) {
  return (
    <main className={styles.main}>
      {!isCreating && !showProjectDetails && (
        <EmptyList setIsCreating={setIsCreating} />
      )}
      {isCreating && (
        <NewProject setIsCreating={setIsCreating} addProject={addProject} />
      )}
      {selectedProject && !isCreating && (
        <ProjectDetails
          project={selectedProject}
          deleteProject={deleteProject}
          addTask={addTask}
          deleteTask={deleteTask}
        />
      )}
    </main>
  );
}
