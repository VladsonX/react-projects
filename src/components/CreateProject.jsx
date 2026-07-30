import FormFieldSet from './FormFieldSet';

function CreateProject() {
  return (
    <form className="flex flex-col gap-4" action="">
      <FormFieldSet title="title" type="text" />
      <FormFieldSet title="description" type="text" />
      <FormFieldSet title="date" type="date" />
    </form>
  );
}

export default CreateProject;
