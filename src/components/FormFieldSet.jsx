function FormFieldSet({ title, type }) {
  return (
    <fieldset className="flex flex-col gap-2">
      <label htmlFor={title}>{title}</label>
      <input className="min-w-8 bg-stone-300 rounded" type={type} id={title} />
    </fieldset>
  );
}

export default FormFieldSet;
