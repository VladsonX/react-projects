import Main from './components/Main';
import Menu from './components/Menu';
import { useState } from 'react';

function App() {
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [projects, setProjects] = useState([]);
  const [openedProject, setOpenedProject] = useState(null);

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
    setOpenedProject(project);
  }
  function updateProjectTasks(projectToEdit) {
    setOpenedProject(projectToEdit);

    setProjects(prev => {
      return prev.map(project => {
        if (project.title === projectToEdit.title) {
          return { ...project, tasks: projectToEdit.tasks };
        }
        return project;
      });
    });
  }

  return (
    <div className="grid grid-cols-[2fr_8fr]">
      <Menu
        openProjectHandler={openProjectHandler}
        projects={projects}
        createProjectHandler={createProjectHandler}
      />
      <Main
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
