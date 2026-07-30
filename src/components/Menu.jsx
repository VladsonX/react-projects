import Button from './Button';
function Menu() {
  return (
    <nav className="bg-stone-900 text-zinc-50 flex flex-col px-6 py-12 rounded-r-md min-h-screen gap-2">
      <h2 className="font-comfortaa">Your projects</h2>
      <Button>Add project</Button>
    </nav>
  );
}

export default Menu;
