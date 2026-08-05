function FormFieldSet({ title, type, as = 'input', ref, required, autofocus }) {
  let inputClasses = `min-w-8 bg-stone-300 rounded p-2 ${as === 'description' ? 'min-h-16' : 'min-h-8'}`;

  const InputElement =
    as === 'description' ? (
      <textarea
        autoFocus={autofocus}
        required={required}
        ref={ref}
        className={inputClasses}
        type={type}
        id={title}
      />
    ) : (
      <input
        autoFocus={autofocus}
        required={required}
        ref={ref}
        className={inputClasses}
        type={type}
        id={title}
      />
    );
  return (
    <fieldset className="flex flex-col gap-2">
      <label htmlFor={title}>{title.toUpperCase()}</label>
      {InputElement}
    </fieldset>
  );
}

export default FormFieldSet;
