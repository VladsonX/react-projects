function Button({
  clickHandler,
  as = 'default',
  children = 'Click me',
  ...props
}) {
  let buttonClasses =
    'rounded max-w-48 py-2 px-4 cursor-pointer hover:text-zinc-50 duration-150';
  if (as === 'submit')
    buttonClasses += ' bg-teal-700 hover:bg-teal-900 text-zinc-100';
  else if (as === 'delete')
    buttonClasses += ' bg-transparent hover:bg-red-700 text-stone-900';
  else buttonClasses += ' bg-transparent hover:bg-stone-800 text-stone-900';

  return (
    <button className={buttonClasses} onClick={clickHandler} {...props}>
      {children}
    </button>
  );
}

export default Button;
