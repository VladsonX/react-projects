function ProjectListItem({ project, openProject, active }) {
  const baseClasses =
    'animate-fadein w-full min-h-4 cursor-pointer text-left px-2 py-1 text-stone-300 hover:text-zinc-50 duration-150 hover:bg-stone-800 rounded h-max truncate';

  const activeClasses = active ? 'bg-stone-800' : '';

  return (
    <li className="flex w-full text-sm md:text-base h-8 min-w-0">
      <button
        onClick={() => openProject(project)}
        className={`${baseClasses} ${activeClasses}`}
      >
        {project.title}
      </button>
    </li>
  );
}

export default ProjectListItem;
