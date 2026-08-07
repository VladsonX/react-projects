function Main({
  isCreatingProject,
  openedProject,
  content,
  createProject,
  placeholder,
}) {
  return (
    <main className="animate-fadein min-w-0 flex flex-col items-center font-comfortaa py-6 px-8 sm:py-10 sm:px-12 md:py-18 md:px-24 max-h-screen overflow-hidden">
      {isCreatingProject && createProject}
      {!openedProject && !isCreatingProject && placeholder}
      {openedProject && !isCreatingProject && content}
    </main>
  );
}

export default Main;
