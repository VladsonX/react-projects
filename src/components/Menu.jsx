import CreateNewProjectButton from './CreateNewProjectButton';
import ProjectListItem from './ProjectListItem';

function Menu({ createProjectHandler, projects, openProjectHandler }) {
  return (
    <nav className="bg-stone-900 text-zinc-50 flex flex-col px-6 py-12 rounded-r-md min-h-screen gap-2">
      <h2 className="font-comfortaa">Your projects</h2>
      <ul className="flex flex-col gap-2 w-full relative">
        <li className="flex w-full">
          <CreateNewProjectButton onClick={createProjectHandler}>
            + Add project
          </CreateNewProjectButton>
        </li>
        {projects &&
          projects.map(project => (
            <ProjectListItem
              key={project.title + project.descr + project.date}
              openProject={openProjectHandler}
              project={project}
            />
          ))}
      </ul>
    </nav>
  );
}

export default Menu;
