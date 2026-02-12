import { createContext, useContext, useReducer } from "react";

export const LayoutContext = createContext();

export const initialState = {
  projects: [],
  selectedProjectId: null,
  isCreating: false,
  showProjectDetails: false,
};

export function layoutReducer(state, action) {
  switch (action.type) {
    case "ADD_PROJECT":
      return {
        ...state,
        projects: [...state.projects, { ...action.payload, tasks: [] }],
        isCreating: false,
      };
    case "CREATE_PROJECT":
      return {
        ...state,
        isCreating: true,
        showProjectDetails: false,
        selectedProjectId: null,
      };
    case "CANCEL_CREATING":
      return {
        ...state,
        isCreating: false,
      };
    case "DELETE_PROJECT":
      return {
        ...state,
        projects: state.projects.filter(
          (project) => project.id !== state.selectedProjectId,
        ),
        showProjectDetails: false,
        selectedProjectId: null,
      };
    case "SELECT_PROJECT":
      return {
        ...state,
        showProjectDetails: true,
        selectedProjectId: action.payload.id,
      };
    case "ADD_TASK_TO_SELECTED_PROJECT":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.payload.projectId
            ? { ...project, tasks: [...project.tasks, action.payload.task] }
            : project,
        ),
      };
    case "DELETE_TASK_FROM_SELECTED_PROJECT":
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === action.payload.projectId
            ? {
                ...project,
                tasks: project.tasks.filter(
                  (task) => task.id !== action.payload.taskId,
                ),
              }
            : project,
        ),
      };
    default:
      return state;
  }
}

export function LayoutProvider({ children }) {
  const [state, dispatch] = useReducer(layoutReducer, initialState);

  const selectedProject = state.projects.find(
    (p) => p.id === state.selectedProjectId,
  );

  function createNewProject() {
    dispatch({ type: "CREATE_PROJECT" });
  }

  function cancelCreating() {
    dispatch({ type: "CANCEL_CREATING" });
  }

  function addProject(newProject) {
    dispatch({ type: "ADD_PROJECT", payload: newProject });
  }

  function deleteProject() {
    dispatch({ type: "DELETE_PROJECT" });
  }

  function selectProject(project) {
    dispatch({ type: "SELECT_PROJECT", payload: project });
  }

  function addTaskToSelectedProject(projectId, task) {
    dispatch({
      type: "ADD_TASK_TO_SELECTED_PROJECT",
      payload: {
        projectId,
        task,
      },
    });
  }

  function deleteTaskFromSelectedProject(projectId, taskId) {
    dispatch({
      type: "DELETE_TASK_FROM_SELECTED_PROJECT",
      payload: {
        projectId,
        taskId,
      },
    });
  }

  return (
    <LayoutContext.Provider
      value={{
        state,
        selectedProject,
        createNewProject,
        cancelCreating,
        addProject,
        deleteProject,
        selectProject,
        addTaskToSelectedProject,
        deleteTaskFromSelectedProject,
      }}
    >
      {children}
    </LayoutContext.Provider>
  );
}

export function useLayout() {
  return useContext(LayoutContext);
}
