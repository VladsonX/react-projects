function Button({ onClick, children, ...props }) {
  return (
    <button className onClick={onClick} {...props} className="">
      {children}
    </button>
  );
}

export default Button;
