import React from 'react';

function ProjectListItem({ project, openProject, active }) {
  let classes =
    'animate-fadein w-full min-h-4 cursor-pointer text-left px-2 py-1 text-stone-300 hover:text-zinc-50 duration-150 hover:bg-stone-800 rounded';
  classes += active ? ' bg-stone-800' : '';

  return (
    <li className="flex w-full">
      <button onClick={() => openProject(project)} className={classes}>
        {project.title}
      </button>
    </li>
  );
}

export default ProjectListItem;
