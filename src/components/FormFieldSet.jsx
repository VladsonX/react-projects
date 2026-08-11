function FormFieldSet({ title, as = 'input', ...props }) {
  let inputClasses = `duration-150 text-sm md:text-base min-w-8 bg-stone-300 rounded p-2 ${as === 'description' ? 'min-h-16' : 'min-h-8'}`;

  const InputElement =
    as === 'description' ? (
      <textarea className={inputClasses} id={title} {...props} />
    ) : (
      <input className={inputClasses} id={title} {...props} />
    );
  return (
    <fieldset className="flex flex-col gap-2">
      <label htmlFor={title}>{title.toUpperCase()}</label>
      {InputElement}
    </fieldset>
  );
}

export default FormFieldSet;
