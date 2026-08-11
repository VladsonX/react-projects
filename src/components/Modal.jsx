import Button from './Button';
import { createPortal } from 'react-dom';

function Modal({ onConfirm, onCancel, message, ref }) {
  return createPortal(
    <dialog
      onClose={onCancel}
      className="animate-fadein rounded backdrop:bg-black/50 backdrop:backdrop-blur-md backdrop:animate-fadein m-auto "
      ref={ref}
    >
      <div className="py-8 px-12 flex justify-center item-center flex-col gap-8">
        <p>{message}</p>
        <form className="flex justify-center gap-4" method="dialog">
          <Button onClick={onCancel}>Close</Button>
          {onConfirm && (
            <Button as="delete" onClick={onConfirm}>
              Delete
            </Button>
          )}
        </form>
      </div>
    </dialog>,
    document.querySelector('#modal-root'),
  );
}

export default Modal;
