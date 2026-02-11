import { useState } from "react";
import styles from "./Layout.module.scss";

import Main from "../Main/Main";
import SideBar from "../SideBar/SideBar";

export default function Layout() {
  const [projects, setProjects] = useState([]);
  const [isCreating, setIsCreating] = useState(false);
  const [showProjectDetails, setShowProjectDetails] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  function createNewProject() {
    setShowProjectDetails(false);
    setIsCreating(true);
  }

  function addProject(newProject) {
    setProjects((prev) => [...prev, { ...newProject, tasks: [] }]);
    setIsCreating(false);
  }

  function deleteProject() {
    setProjects((prevProjects) =>
      prevProjects.filter((project) => project.id !== selectedProjectId),
    );
    setShowProjectDetails(false);
    setSelectedProjectId(null);
  }

  function handleProjectDetails(project) {
    setSelectedProjectId(project.id);
    setShowProjectDetails(true);
  }

  function addTaskToSelectedProject(projectId, task) {
    setProjects((prevProjects) =>
      prevProjects.map((project) =>
        project.id === projectId
          ? { ...project, tasks: [...project.tasks, task] }
          : project,
      ),
    );
  }

  function deleteTaskFromSelectedProject(projectId, taskId) {
    setProjects((prevProjects) =>
      prevProjects.map((project) =>
        project.id === projectId
          ? {
              ...project,
              tasks: project.tasks.filter((task) => task.id !== taskId),
            }
          : project,
      ),
    );
  }

  return (
    <div className={styles.layout}>
      <SideBar
        projects={projects}
        createNewProject={createNewProject}
        handleProjectDetails={handleProjectDetails}
      />
      <Main
        createNewProject={createNewProject}
        isCreating={isCreating}
        setIsCreating={setIsCreating}
        addProject={addProject}
        deleteProject={deleteProject}
        showProjectDetails={showProjectDetails}
        selectedProject={selectedProject}
        addTask={addTaskToSelectedProject}
        deleteTask={deleteTaskFromSelectedProject}
      />
    </div>
  );
}
