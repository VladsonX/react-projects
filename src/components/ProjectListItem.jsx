function ProjectListItem({ project, openProject, active }) {
  const baseClasses =
    'flex justify-between items-center animate-fadein w-full min-h-4 cursor-pointer text-left px-2 py-1 text-stone-300 hover:text-zinc-50 duration-150 hover:bg-stone-800 rounded h-max truncate';

  const activeClasses = active ? 'bg-stone-800' : '';

  return (
    <li className="flex w-full items-stretch text-sm md:text-base h-8 min-w-0 relative gap-2">
      <button
        onClick={() => openProject(project)}
        className={`${baseClasses} ${activeClasses}`}
      >
        <span className="truncate">{project.title}</span>
        {project.tasks?.length > 0 && (
          <div className="w-3 h-3 flex items-center justify-center p-3 text-xs text-zinc-50 rounded-full bg-stone-700 aspect-square">
            {project.tasks.length > 99 ? '∞' : project.tasks.length}
          </div>
        )}
      </button>
    </li>
  );
}

export default ProjectListItem;
