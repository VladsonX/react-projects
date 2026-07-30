import { FcList } from 'react-icons/fc';
import Button from './Button';

function Main() {
  return (
    <main className="flex-4 font-comfortaa flex-col flex align-center text-center py-12 px-6 gap-4">
      <FcList />
      <h1 className="text-4xl font-semibold text-teal-700">
        No Project selected
      </h1>
      <p className="text-base text-stone-500">
        Select a project or get started with a new one
      </p>
      <Button>Create new project</Button>
    </main>
  );
}

export default Main;
