import { useRef, useState } from 'react';
import { v4 as uuid } from 'uuid';
import Button from './Button';
function Project({ project, handleUpdateProjectTasks, deleteProjectTask }) {
  const tasks = project.tasks ?? [];
  const newTask = useRef();

  function addNewTask(e) {
    e.preventDefault();
    const newTaskValue = { name: newTask.current.value, id: uuid() };
    if (!newTask.current.value) return;

    const updatedTasks = [...tasks, newTaskValue];
    const updatedProject = { ...project, tasks: updatedTasks };

    handleUpdateProjectTasks(updatedProject);

    newTask.current.value = '';
    newTask.current.focus();
  }

  // function deleteTask(taskId) {
  //   const updatedProject = { ...project };
  //   const idx = updatedProject.tasks.findIndex(task => task.id === taskId);
  //   updatedProject.tasks.splice(idx, 1);
  //   handleUpdateProjectTasks(updatedProject);
  // }

  function deleteTask(taskId) {
    deleteProjectTask(project.id, taskId);
  }
  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex justify-between min-w-4xl">
          <h1 className="text-5xl text-stone-900">{project.title}</h1>
          <Button as="delete">Delete</Button>
        </div>
        <p className="text-stone-500">{project.date}</p>
        <pre>{project.description}</pre>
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
                key={task.id}
              >
                <p className="flex items-center-safe">{task.name}</p>
                <Button clickHandler={() => deleteTask(task.id)} as="delete">
                  Delete
                </Button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

export default Project;
