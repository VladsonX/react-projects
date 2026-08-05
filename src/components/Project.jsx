import { useRef, useState } from 'react';
import { v4 as uuid } from 'uuid';
import Button from './Button';
function Project({
  project,
  handleUpdateProjectTasks,
  deleteProjectTask,
  deleteProject,
}) {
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

  function deleteProjectHandler() {
    deleteProject(project.id);
  }
  return (
    <>
      <div className="flex flex-col gap-4 w-full">
        <div className="flex justify-between min-w-4xl">
          <h1 className="text-5xl text-stone-900">{project.title}</h1>
          <Button onClick={deleteProjectHandler} as="delete">
            Delete
          </Button>
        </div>
        <p className="text-stone-500">{project.date}</p>
        <pre className="whitespace-pre-wrap wrap-break-word text-stone-600">
          {project.description}
        </pre>
      </div>
      <hr className="w-full mt-2 mb-8" />
      <div className="flex flex-col gap-4 w-full">
        <h2 className="text-2xl text-stone-700 mr-auto">Tasks</h2>
        <form onSubmit={addNewTask} className="flex gap-2" action="">
          <input
            required
            ref={newTask}
            className="flex-1 bg-stone-300 rounded p-2 min-h-8 hover:outline-2 hover:outline-teal-700 duration-150"
            id="task"
            type="text"
          />
          <Button as="submit">Add Task</Button>
        </form>
        {tasks.length > 0 && (
          <ul className="flex flex-col gap-2">
            {tasks.map(task => (
              <li
                className="animate-fadein min-h-12 min-w-full bg-stone-300 flex justify-between px-4 py-2 rounded hover:bg-stone-400 duration-150 hover:translate-x-1"
                key={task.id}
              >
                <p className="flex items-center-safe truncate">{task.name}</p>
                <Button onClick={() => deleteTask(task.id)} as="delete">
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
