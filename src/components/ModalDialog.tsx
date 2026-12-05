import { useLayoutEffect, useRef } from "react";
import type { KeyboardEventHandler, ReactNode } from "react";

interface Props {
  children: ReactNode;
  className: string;
  labelledBy: string;
  onClose: () => void;
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>;
}

export default function ModalDialog({
  children,
  className,
  labelledBy,
  onClose,
  onKeyDown,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={onKeyDown}
      className={`fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-transparent text-inherit backdrop:bg-black/80 backdrop:backdrop-blur-md open:flex ${className}`}
    >
      {children}
    </dialog>
  );
}
