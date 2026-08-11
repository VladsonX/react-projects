import Main from './components/Main';
import Sidebar from './components/Sidebar';
import { useRef, useState, useEffect } from 'react';
import Modal from './components/Modal';
import { v4 as uuid } from 'uuid';
import Project from './components/Project';
import CreateProject from './components/CreateProject';
import MainPlaceholder from './components/MainPlaceholder';
import ProjectListItem from './components/ProjectListItem';
// const testObj = {
//   title: 'React weather',
//   description:
//     'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga deserunt ullam iste esse est blanditiis cum vero, assumenda qui et, obcaecati aliquid deleniti ad, fugit id facere odio consequuntur soluta?',
//   date: '2024-12-12',
//   id: uuid(),
//   tasks: [{ name: 'Create a dashboard', id: uuid() }],
// };

function App() {
  const [isCreatingProject, setIsCreatingProject] = useState(false);
  const [projects, setProjects] = useState(() => {
    try {
      const stored = localStorage.getItem('reactProjects');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [openedProjectId, setOpenedProjectId] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);

  const modalRef = useRef();

  const openedProject = projects.find(
    project => project.id === openedProjectId,
  );

  useEffect(() => {
    localStorage.setItem('reactProjects', JSON.stringify(projects));
  }, [projects]);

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
    setOpenedProjectId(project.id);
  }
  function openProjectHandler(project) {
    setOpenedProjectId(project.id);
    setIsCreatingProject(false);
  }
  function updateProjectTasks(projectToEdit) {
    // setOpenedProjectId(projectToEdit.id);

    setProjects(prev => {
      return prev.map(project => {
        if (project.id === projectToEdit.id) {
          return { ...project, tasks: projectToEdit.tasks };
        }
        return project;
      });
    });
  }

  function handleDeleteItem(e) {
    e.preventDefault();
    if (itemToDelete.deleteType === 'task') {
      setProjects(prev =>
        prev.map(project => {
          return project.id !== itemToDelete.projectId
            ? project
            : {
                ...project,
                tasks: project.tasks.filter(
                  task => task.id !== itemToDelete.taskId,
                ),
              };
        }),
      );
    }
    if (itemToDelete.deleteType === 'project') {
      setProjects(prev =>
        prev.filter(project => project.id !== itemToDelete.projectId),
      );
    }
    modalRef.current.close();
  }

  function deleteProjectTask(projectId, taskId) {
    setItemToDelete({
      deleteType: 'task',
      projectId: projectId,
      taskId: taskId,
    });
    modalRef.current.showModal();
  }
  function handleDeleteProjectConfirmation(projectId) {
    setItemToDelete({
      deleteType: 'project',
      projectId: projectId,
    });
    modalRef.current.showModal();
  }

  function handleCloseModal(e) {
    e.preventDefault();
    modalRef.current.close();
  }

  const content = (
    <Project
      deleteProject={handleDeleteProjectConfirmation}
      deleteProjectTask={deleteProjectTask}
      handleUpdateProjectTasks={updateProjectTasks}
      project={openedProject}
    />
  );

  const createProject = (
    <CreateProject
      saveProject={saveNewProject}
      cancelCreateProject={cancelCreateProject}
    />
  );

  const placeholder = (
    <MainPlaceholder createProjectHandler={createProjectHandler} />
  );

  const projectsListItems =
    projects &&
    projects.map(project => (
      <ProjectListItem
        key={project.id}
        openProject={openProjectHandler}
        project={project}
        active={openedProject && project.id === openedProject.id}
      />
    ));

  return (
    <div className="grid md:grid-cols-[2fr_8fr]">
      <Sidebar
        content={projectsListItems}
        createProjectHandler={createProjectHandler}
      />
      <Main
        content={content}
        createProject={createProject}
        openedProject={openedProject}
        isCreatingProject={isCreatingProject}
        placeholder={placeholder}
      />
      <Modal
        message={`Are you sure to delete this ${itemToDelete ? itemToDelete.deleteType : ''}?`}
        ref={modalRef}
        onConfirm={handleDeleteItem}
        onCancel={handleCloseModal}
      />
    </div>
  );
}

export default App;
