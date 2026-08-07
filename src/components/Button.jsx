function Button({ onClick, as = 'default', children = 'Click me', ...props }) {
  let buttonClasses =
    'rounded-md py-2 px-4 cursor-pointer hover:text-zinc-50 duration-150 text-xs md:text-base';
  if (as === 'submit')
    buttonClasses += ' bg-teal-700 hover:bg-teal-900 text-zinc-100';
  else if (as === 'delete')
    buttonClasses += ' bg-transparent hover:bg-red-700 text-red-700';
  else if (as === 'menu')
    buttonClasses += ' bg-teal-700 w-full hover:bg-teal-900 text-zinc-50';
  else buttonClasses += ' bg-transparent hover:bg-stone-800 text-stone-900';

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
