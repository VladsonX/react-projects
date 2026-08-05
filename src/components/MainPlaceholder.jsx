import Button from './Button';
import { Scroll } from 'lucide-react';

function MainPlaceholder({ createProjectHandler }) {
  return (
    <div className="text-center flex-col flex items-center gap-4">
      <Scroll className="size-18 text-stone-300" />
      <h1 className="text-4xl font-semibold text-stone-700">
        No Project selected
      </h1>
      <p className="text-base text-stone-500">
        Select a project or get started with a new one
      </p>
      <Button onClick={createProjectHandler} as="submit">
        Create new project
      </Button>
    </div>
  );
}

export default MainPlaceholder;
