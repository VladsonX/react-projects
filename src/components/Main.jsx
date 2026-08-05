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
}) {
  return (
    <main className="flex-4 flex flex-col items-center font-comfortaa py-12 px-6">
      {isCreatingProject && (
        <CreateProject saveProject={onSave} cancelCreateProject={onCancel} />
      )}
      {!projects.length && !isCreatingProject && (
        <MainPlaceholder createProjectHandler={createProjectHandler} />
      )}
      {openedProject && !isCreatingProject && (
        <Project
          deleteProjectTask={deleteProjectTask}
          handleUpdateProjectTasks={updateProjectTasks}
          project={openedProject}
        />
      )}
    </main>
  );
}

export default Main;
