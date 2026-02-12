import { useRef } from "react";
import styles from "./NewProject.module.scss";
import { useLayout } from "../../store/LayoutContext.jsx";

export default function NewProject() {
  const titleInputRef = useRef();
  const descriptionInputRef = useRef();
  const dateInputRef = useRef();

  const { addProject, cancelCreating } = useLayout();

  function saveProject(event) {
    event.preventDefault();
    const isProjectValid =
      titleInputRef.current.value &&
      descriptionInputRef.current.value &&
      dateInputRef.current.value;

    if (isProjectValid) {
      const newProject = {
        id: Date.now(),
        title: titleInputRef.current.value,
        description: descriptionInputRef.current.value,
        date: dateInputRef.current.value,
      };

      addProject(newProject);
    }
  }

  function handleCancelCreating(event) {
    event.preventDefault();
    cancelCreating();
  }

  return (
    <form className={styles["new-project"]}>
      <div className={styles["new-project__btns"]}>
        <button
          className={styles["new-project__btn-cancel"]}
          onClick={handleCancelCreating}
        >
          Cancel
        </button>
        <button
          onClick={saveProject}
          className={styles["new-project__btn-save"]}
        >
          Save
        </button>
      </div>

      <label htmlFor="title">Title</label>
      <input ref={titleInputRef} id="title" type="text" required />

      <label htmlFor="description">Description</label>
      <textarea
        ref={descriptionInputRef}
        id="description"
        rows="2"
        className={styles["new-project__description"]}
        required
      />

      <label htmlFor="date">Date</label>
      <input
        ref={dateInputRef}
        id="date"
        type="date"
        className={styles["new-project__date"]}
        required
      />
    </form>
  );
}
