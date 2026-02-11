import { useRef } from "react";
import styles from "./Tasks.module.scss";

export default function Tasks({ tasks, selectedProject, addTask, clearTask }) {
  const input = useRef();

  function handleAddTask() {
    const currentTask = input.current.value;
    if (!currentTask) return;

    const newTask = {
      id: Date.now(),
      title: currentTask,
    };

    addTask(selectedProject.id, newTask);
    input.current.value = "";
  }

  function clearCurrentTask(id) {
    clearTask(selectedProject.id, id);
  }

  return (
    <div className={styles.tasks}>
      <p className={styles.tasks__title}>Tasks</p>
      <div className={styles["tasks__add-row"]}>
        <input ref={input} className={styles["tasks__input"]} type="text" />
        <button
          onClick={() => handleAddTask()}
          className={styles["tasks__add-button"]}
        >
          Add tasks
        </button>
      </div>
      <ul className={styles.tasks__list}>
        {tasks.map((task) => (
          <li key={task.id} className={styles.tasks__item}>
            <div className={styles["tasks__item-title"]}>{task.title}</div>
            <button
              onClick={() => clearCurrentTask(task.id)}
              className={styles["tasks__item-btn"]}
            >
              Clear
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
