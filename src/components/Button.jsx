function Button({ onClick, as = 'menu', children, ...props }) {
  let buttonClasses =
    'rounded text-zinc-100 max-w-48 py-2 px-4 cursor-pointer hover:text-zinc-50 duration-150';
  buttonClasses +=
    as === 'menu'
      ? ' bg-stone-700 hover:bg-stone-800'
      : ' bg-teal-700 hover:bg-teal-900';
  return (
    <button className={buttonClasses} onClick={onClick} {...props}>
      {children}
    </button>
  );
}

export default Button;
