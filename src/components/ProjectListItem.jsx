import React from 'react';

function ProjectListItem({ project, openProject }) {
  return (
    <li className="flex w-full">
      <button
        onClick={() => openProject(project)}
        className="w-full min-h-4 cursor-pointer text-left px-2 py-1 text-stone-300 hover:text-zinc-50 duration-150 hover:bg-stone-800 rounded"
      >
        {project.title}
      </button>
    </li>
  );
}

export default ProjectListItem;
