import type { ComponentProps, ReactElement, ReactNode, Ref } from 'react';
import { Alert, AlertDescription, AlertTitle } from '../Alert/Alert';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../AlertDialog/AlertDialog';

export type ConfirmDialogProps = {
  open: boolean;
  /** Not called while `pending`; the app sets `open` to false when the API answers. */
  onOpenChange: (open: boolean) => void;
  /** The button that opens it; without it the app controls `open` alone. */
  trigger?: ReactElement;
  title: ReactNode;
  description: ReactNode;
  confirmLabel: ReactNode;
  cancelLabel?: ReactNode;
  destructive?: boolean;
  pending?: boolean;
  /** Blocks the confirmation, such as before a required field. */
  disabled?: boolean;
  /** The failure of the last attempt, already described by the app. */
  error?: { title: ReactNode; description: ReactNode } | null | undefined;
  onConfirm: () => void;
  confirmRef?: Ref<HTMLButtonElement>;
  onCloseAutoFocus?: ComponentProps<typeof AlertDialogContent>['onCloseAutoFocus'];
  /** Fields and notices between the description and the error. */
  children?: ReactNode;
};

/** A controlled confirmation that stays open until the app says the action is done. */
export function ConfirmDialog({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  confirmLabel,
  cancelLabel = 'Voltar',
  destructive = false,
  pending = false,
  disabled = false,
  error,
  onConfirm,
  confirmRef,
  onCloseAutoFocus,
  children,
}: ConfirmDialogProps) {
  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        if (!pending) onOpenChange(next);
      }}
    >
      {trigger ? <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger> : null}
      <AlertDialogContent {...(onCloseAutoFocus && { onCloseAutoFocus })}>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        {children}
        {error ? (
          <Alert variant="destructive">
            <AlertTitle>{error.title}</AlertTitle>
            <AlertDescription>{error.description}</AlertDescription>
          </Alert>
        ) : null}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>{cancelLabel}</AlertDialogCancel>
          <AlertDialogAction
            ref={confirmRef}
            variant={destructive ? 'destructive' : 'primary'}
            disabled={disabled}
            loading={pending}
            onClick={(event) => {
              // Radix closes on Action; here only the app closes.
              event.preventDefault();
              onConfirm();
            }}
          >
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
