function CreateNewProjectButton({
  clickHandler,
  children = 'Click me',
  ...props
}) {
  return (
    <button
      className="rounded py-2 px-4 cursor-pointer duration-150 bg-stone-800 hover:bg-stone-900 text-zinc-50 w-full"
      onClick={clickHandler}
      {...props}
    >
      {children}
    </button>
  );
}

export default CreateNewProjectButton;
