import { useRef, useState } from 'react';
import { v4 as uuid } from 'uuid';
import Button from './Button';
import Modal from './Modal';
function Project({
  project,
  handleUpdateProjectTasks,
  deleteProjectTask,
  deleteProject,
}) {
  const [clickedTask, setClickedTask] = useState(null);
  const tasks = project.tasks ?? [];
  const newTask = useRef();
  const modal = useRef();

  function showModal(name) {
    setClickedTask(name);
    modal.current.showModal();
  }

  function closeModal() {
    modal.current.close();
  }

  function addNewTask(e) {
    e.preventDefault();
    const newTaskValue = { name: newTask.current.value, id: uuid() };
    if (!newTask.current.value.trim()) return;

    const updatedTasks = [...tasks, newTaskValue];
    const updatedProject = { ...project, tasks: updatedTasks };

    handleUpdateProjectTasks(updatedProject);

    newTask.current.value = '';
    newTask.current.focus();
  }

  function deleteTask(taskId) {
    deleteProjectTask(project.id, taskId);
  }

  function deleteProjectHandler() {
    deleteProject(project.id);
  }

  const formattedDate = new Date(project.date).toLocaleString(
    navigator.language,
    {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    },
  );
  return (
    <>
      <div className="max-h-full w-full">
        <div className="flex flex-col md:gap-4 gap-2 w-full max-h-[30vh]">
          <div className="flex justify-between">
            <h1 className="text-2xl md:text-5xl max-h-1/2 text-stone-900 font-bold truncate">
              {project.title}
            </h1>
            <Button onClick={deleteProjectHandler} as="delete">
              Delete
            </Button>
          </div>
          <p className="text-sm md:text-stone-500">{formattedDate}</p>
          <pre className="text-sm md:text-base whitespace-pre-wrap wrap-break-word text-stone-600 max-height-full overflow-y-auto">
            {project.description}
          </pre>
        </div>
        <hr className="w-full mt-2 mb-8 " />
        <div className="flex flex-col gap-4 w-full max-h-[70vh]">
          <h2 className="text-2xl text-stone-700 mr-auto">
            Tasks {project.tasks && `(${project.tasks.length})`}
          </h2>
          <form onSubmit={addNewTask} className="flex gap-2" action="">
            <input
              required
              ref={newTask}
              className="flex-1 bg-stone-200 rounded p-2 min-h-8 hover:outline-2 hover:outline-teal-700 duration-150"
              id="task"
              type="text"
            />
            <Button as="submit">Add Task</Button>
          </form>
          {tasks.length === 0 && (
            <p className="md:text-base text-sm text-stone-500">
              This project doesn't have any task yet.
            </p>
          )}
          {tasks.length > 0 && (
            <ul className="flex flex-col gap-2 overflow-y-auto overflow-x-hidden flex-1">
              {tasks.map(task => (
                <li
                  className="animate-fadein w-full bg-stone-200 flex justify-between px-4 py-2 rounded hover:bg-stone-300 duration-150 hover:translate-x-1"
                  key={task.id}
                >
                  <button
                    onClick={() => showModal(task.name)}
                    className="flex items-center-safe truncate w-full cursor-pointer"
                  >
                    {task.name}
                  </button>
                  <Button onClick={() => deleteTask(task.id)} as="delete">
                    Delete
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <Modal ref={modal} onCancel={closeModal} message={clickedTask} />
    </>
  );
}

export default Project;
