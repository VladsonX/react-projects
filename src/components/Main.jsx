function Main({
  isCreatingProject,
  openedProject,
  content,
  createProject,
  placeholder,
}) {
  return (
    <main className="animate-fadein min-w-0 flex flex-col items-center font-comfortaa py-18 px-24">
      {isCreatingProject && createProject}
      {!openedProject && !isCreatingProject && placeholder}
      {openedProject && !isCreatingProject && content}
    </main>
  );
}

export default Main;
