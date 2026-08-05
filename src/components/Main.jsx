import MainPlaceholder from './MainPlaceholder';
import CreateProject from './CreateProject';
import Project from './Project';

function Main({
  deleteProjectTask,
  isCreatingProject,
  openedProject,
  createProjectHandler,
  onCancel,
  onSave,
  projects,
  updateProjectTasks,
  deleteProject,
}) {
  return (
    <main className="min-w-0 flex flex-col items-center font-comfortaa py-12 px-12">
      {isCreatingProject && (
        <CreateProject saveProject={onSave} cancelCreateProject={onCancel} />
      )}

      {!openedProject && !isCreatingProject && (
        <MainPlaceholder createProjectHandler={createProjectHandler} />
      )}
      {openedProject && !isCreatingProject && (
        <Project
          deleteProject={deleteProject}
          deleteProjectTask={deleteProjectTask}
          handleUpdateProjectTasks={updateProjectTasks}
          project={openedProject}
        />
      )}
    </main>
  );
}

export default Main;
