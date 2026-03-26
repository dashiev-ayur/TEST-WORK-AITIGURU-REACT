import * as Dialog from "@radix-ui/react-dialog";
import type { ReactNode } from "react";
import { IconClose } from "@/shared/icons";

type AppDialogProps = {
  /** Элемент, открывающий диалог (обычно кнопка) */
  trigger: ReactNode;
  title: string;
  description?: string;
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function AppDialog({
  trigger,
  title,
  description,
  children,
  open,
  onOpenChange,
}: AppDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40" />
        <Dialog.Content
          className="fixed left-1/2 top-1/2 z-50 w-[min(calc(100vw-2rem),28rem)] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-gray-100 bg-white p-6 text-left shadow-lg outline-none"
          {...(!description ? { "aria-describedby": undefined } : {})}
        >
          <Dialog.Close
            type="button"
            className="absolute right-4 top-4 inline-flex rounded-md p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-800"
            aria-label="Закрыть"
          >
            <IconClose className="size-5" />
          </Dialog.Close>
          <Dialog.Title className="pr-10 text-lg font-semibold text-gray-900">
            {title}
          </Dialog.Title>
          {description ? (
            <Dialog.Description className="mt-1 text-sm text-gray-500">
              {description}
            </Dialog.Description>
          ) : null}
          <div className="mt-4 text-sm text-gray-700">{children}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
