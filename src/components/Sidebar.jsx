import { useRef, useState } from 'react';
import Button from './Button';

function Sidebar({ createProjectHandler, content }) {
  const [isMobileSidebarHidden, setIsMobileSidebarHidden] = useState(false);
  function toggleSidebar() {
    setIsMobileSidebarHidden(prev => !prev);
  }

  function addProjectHandler() {
    createProjectHandler();
    toggleSidebar();
  }

  const sidebarClasses = `min-w-0 fixed bottom-0 left-0 w-full h-dvh bg-black/90 md:bg-stone-900 text-stone-50 flex flex-col px-6 py-12 rounded-r-md md:h-screen gap-2 md:relative duration-300 ${isMobileSidebarHidden ? 'translate-y-12/13' : 'translate-y-0'} md:translate-y-0`;
  return (
    <aside className={sidebarClasses}>
      <button
        onClick={toggleSidebar}
        className="absolute top-4 right-4 md:hidden block"
      >
        <div className="w-4 h-4 relative">
          <div
            className={`duration-500 rounded-lg absolute h-0.5 bg-stone-300 
              ${isMobileSidebarHidden ? ' -translate-x-1/4 -rotate-60 w-1/2 left-1/4 translate-y-1/2' : '-translate-1/2 rotate-45 w-full top-1/2 left-1/2'}`}
          ></div>
          <div
            className={`duration-500 rounded-lg absolute h-0.5 bg-stone-300  
              ${isMobileSidebarHidden ? ' -translate-x-3/4 rotate-60 w-1/2 left-3/4 translate-y-1/2' : '-translate-1/2 -rotate-45 w-full top-1/2 left-1/2'}`}
          ></div>
        </div>
      </button>
      <h2 className="font-comfortaa text-base md:text-xl text-stone-200">
        Your projects
      </h2>
      <Button as="menu" onClick={() => addProjectHandler()}>
        + Add project
      </Button>
      <ul className="flex flex-col gap-2 w-full overflow-y-auto mt-2">
        {content}
      </ul>
    </aside>
  );
}

export default Sidebar;
