import { useRef, useState } from 'react';
import Button from './Button';
function Project({ project, handleUpdateProjectTasks }) {
  const tasks = project.tasks ?? [];
  const newTask = useRef();

  function addNewTask(e) {
    e.preventDefault();
    const newTaskValue = newTask.current.value;
    if (!newTask.current.value) return;

    const updatedTasks = [...tasks, newTaskValue];
    const updatedProject = { ...project, tasks: updatedTasks };

    handleUpdateProjectTasks(updatedProject);

    newTask.current.value = '';
    newTask.current.focus();
  }
  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex justify-between min-w-4xl">
          <h1 className="text-5xl text-stone-900">{project.title}</h1>
          <Button as="delete">Delete</Button>
        </div>
        <p className="text-stone-500">{project.date}</p>
        <p>{project.description}</p>
      </div>
      <hr className="min-w-4xl mt-2 mb-8" />
      <div className="flex flex-col gap-4 min-w-4xl">
        <h2 className="text-4xl text-stone-700 mr-auto">Tasks</h2>
        <form className="flex gap-2" action="">
          <input
            ref={newTask}
            className="w-1/2 bg-stone-300 rounded p-2 min-h-8"
            id="task"
            type="text"
          />
          <Button clickHandler={addNewTask}>Add Task</Button>
        </form>
        {tasks.length > 0 && (
          <ul className="flex flex-col gap-2">
            {tasks.map(task => (
              <li
                className="min-h-12 min-w-full bg-stone-300 flex justify-between px-4 py-2 rounded"
                key={task}
              >
                <p className="flex items-center-safe">{task}</p>
                <Button as="delete">Delete</Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default Project;
