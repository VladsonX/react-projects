import FormFieldSet from './FormFieldSet';
import Button from './Button';
import { useRef, useState } from 'react';
import { v4 as uuid } from 'uuid';

function CreateProject({ cancelCreateProject, saveProject }) {
  // const [errorFields, setErrorFields] = useState(null); // TODO
  const formTitle = useRef();
  const formDescr = useRef();
  const formDate = useRef();

  function saveNewProject(e) {
    e.preventDefault();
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
    <form
      onSubmit={saveNewProject}
      className="animate-fadein flex flex-col gap-4 w-full"
    >
      <div className="flex gap-2 justify-end">
        {' '}
        <Button onClick={cancelCreateProject}>Cancel</Button>
        <Button as="submit">Save</Button>
      </div>

      <FormFieldSet
        autoFocus={true}
        required={true}
        ref={formTitle}
        title="title"
        type="text"
      />
      <FormFieldSet
        required={true}
        ref={formDescr}
        as="description"
        title="description"
        type="text"
      />
      <FormFieldSet
        required={true}
        ref={formDate}
        title="due date"
        type="date"
      />
    </form>
  );
}

export default CreateProject;
