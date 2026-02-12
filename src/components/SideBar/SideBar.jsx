import { useLayout } from "../../store/LayoutContext.jsx";

export default function SideBar() {
  const { state, createNewProject, selectProject } = useLayout();
  return (
    <aside className="w-1/4 h-screen bg-black py-4 px-4">
      <h2 className="text-white text-2xl text-center py-4 tracking-wide font-bold mb-8">
        Your project
      </h2>
      <button
        onClick={createNewProject}
        className="text-white text-opacity-25 bg-stone-600 py-2 px-4 rounded-md"
      >
        + New Project
      </button>
      <ul className="mt-8">
        {state.projects.map((project) => (
          <li
            key={project.id}
            className="text-stone-400 py-2 px-4 rounded-md hover:bg-stone-800 hover:text-white cursor-pointer"
            onClick={() => selectProject(project)}
          >
            {project.title}
          </li>
        ))}
      </ul>
    </aside>
  );
}
