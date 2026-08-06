import Button from './Button';

function Sidebar({ createProjectHandler, content }) {
  return (
    <nav className="bg-stone-900 text-zinc-50 flex flex-col px-6 py-12 rounded-r-md min-h-screen gap-2 max-h-screen">
      <h2 className="font-comfortaa">Your projects</h2>
      <Button as="menu" onClick={createProjectHandler}>
        + Add project
      </Button>
      <ul className="flex flex-col gap-2 w-full overflow-y-auto">{content}</ul>
    </nav>
  );
}

export default Sidebar;
