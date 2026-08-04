import FormFieldSet from './FormFieldSet';
import Button from './Button';
import { useRef } from 'react';
import { v4 as uuid } from 'uuid';

function CreateProject({ cancelCreateProject, saveProject }) {
  const formTitle = useRef();
  const formDescr = useRef();
  const formDate = useRef();

  function saveNewProject(e) {
    e.preventDefault();

    if (
      !formTitle.current.value ||
      !formDescr.current.value ||
      !formDate.current.value
    )
      return;
    const newProject = {
      title: formTitle.current.value,
      description: formDescr.current.value,
      date: formDate.current.value,
      id: uuid(),
    };
    saveProject(newProject);
    cancelCreateProject();
  }
  return (
    <form className="flex flex-col gap-4 min-w-4xl">
      <div className="flex gap-2 justify-end">
        {' '}
        <Button onClick={cancelCreateProject}>Cancel</Button>
        <Button onClick={saveNewProject} as="submit">
          Save
        </Button>
      </div>

      <FormFieldSet required={true} ref={formTitle} title="title" type="text" />
      <FormFieldSet
        required={true}
        ref={formDescr}
        as="description"
        title="description"
        type="text"
      />
      <FormFieldSet required={true} ref={formDate} title="date" type="date" />
    </form>
  );
}

export default CreateProject;
