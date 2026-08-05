function Button({ onClick, as = 'default', children = 'Click me', ...props }) {
  let buttonClasses =
    'rounded min-w-24 py-2 px-4 cursor-pointer hover:text-zinc-50 duration-150';
  if (as === 'submit')
    buttonClasses += ' max-w-48 bg-teal-700 hover:bg-teal-900 text-zinc-100';
  else if (as === 'delete')
    buttonClasses += ' max-w-48 bg-transparent hover:bg-red-700 text-red-700';
  else if (as === 'menu')
    buttonClasses += ' bg-teal-700 w-full hover:bg-teal-900 text-zinc-50';
  else
    buttonClasses +=
      ' max-w-48 bg-transparent hover:bg-stone-800 text-stone-900';

  return (
    <button
      type={as === 'submit' ? 'submit' : 'button'}
      className={buttonClasses}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
