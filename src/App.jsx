import Main from './components/Main';
import Menu from './components/Menu';
import { useState } from 'react';

function App() {
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [projects, setProjects] = useState([]);
  const [openedProjectId, setOpenedProjectId] = useState(null);

  const openedProject = projects.find(
    project => project.id === openedProjectId,
  );

  function createProjectHandler() {
    setIsCreatingProject(true);
  }
  function cancelCreateProject() {
    setIsCreatingProject(false);
  }

  function saveNewProject(project) {
    setProjects(prev => {
      return [...prev, project];
    });
  }
  function openProjectHandler(project) {
    setOpenedProjectId(project.id);
  }
  function updateProjectTasks(projectToEdit) {
    setOpenedProjectId(projectToEdit.id);

    setProjects(prev => {
      return prev.map(project => {
        if (project.id === projectToEdit.id) {
          return { ...project, tasks: projectToEdit.tasks };
        }
        return project;
      });
    });
  }

  function deleteProjectTask(projectId, taskId) {
    setProjects(prev =>
      prev.map(project => {
        return project.id !== projectId
          ? project
          : {
              ...project,
              tasks: project.tasks.filter(task => task.id !== taskId),
            };
      }),
    );
    setOpenedProjectId(projectId);
  }

  return (
    <div className="grid grid-cols-[2fr_8fr]">
      <Menu
        openProjectHandler={openProjectHandler}
        projects={projects}
        createProjectHandler={createProjectHandler}
      />
      <Main
        deleteProjectTask={deleteProjectTask}
        updateProjectTasks={updateProjectTasks}
        openedProject={openedProject}
        projects={projects}
        onCancel={cancelCreateProject}
        isCreatingProject={isCreatingProject}
        createProjectHandler={createProjectHandler}
        onSave={project => saveNewProject(project)}
      ></Main>
    </div>
  );
}

export default App;
