function CreateNewProjectButton({
  clickHandler,
  children = 'Click me',
  ...props
}) {
  return (
    <button
      className="rounded py-2 px-4 cursor-pointer duration-150 bg-zinc-50 hover:bg-zinc-300 text-stone-900 w-full"
      onClick={clickHandler}
      {...props}
    >
      {children}
    </button>
  );
}

export default CreateNewProjectButton;
