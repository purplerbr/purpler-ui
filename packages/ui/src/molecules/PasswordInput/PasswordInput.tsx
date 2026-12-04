import { Eye, EyeOff } from 'lucide-react';
import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import { Button } from '../../atoms/Button/Button';
import type { InputProps } from '../../atoms/Input/Input';
import { inputGroupControlVariants, inputGroupVariants } from '../../atoms/Input/Input.variants';
import { cn } from '../../utils/cn';
import {
  passwordInputControlVariants,
  passwordInputToggleVariants,
} from './PasswordInput.variants';

export type PasswordInputProps = Omit<InputProps, 'type' | 'prefix' | 'suffix'>;

const keepFocus = (event: MouseEvent<HTMLButtonElement>): void => {
  event.preventDefault();
};

export function PasswordInput({ className, id, disabled, form, ...props }: PasswordInputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const [visible, setVisible] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Hidden again on submit, so the password is never left on screen or in the back/forward cache.
  useEffect(() => {
    const owner = toggleRef.current?.form;
    if (!owner) return undefined;
    const hide = () => {
      setVisible(false);
    };
    owner.addEventListener('submit', hide);
    return () => {
      owner.removeEventListener('submit', hide);
    };
  }, [form]);

  return (
    <div data-slot="password-input" className={cn(inputGroupVariants(), className)}>
      <input
        data-slot="input"
        id={inputId}
        type={visible ? 'text' : 'password'}
        disabled={disabled}
        form={form}
        className={cn(inputGroupControlVariants(), passwordInputControlVariants())}
        // Shown as text, the keyboard and spell checkers must not touch or send the password.
        spellCheck={false}
        autoCapitalize="none"
        autoCorrect="off"
        {...props}
      />
      <Button
        ref={toggleRef}
        variant="ghost"
        size="icon"
        // A toggle keeps one name and reports its state with aria-pressed (WAI-ARIA APG).
        aria-label="Mostrar senha"
        aria-pressed={visible}
        aria-controls={inputId}
        disabled={disabled}
        form={form}
        className={passwordInputToggleVariants()}
        onMouseDown={keepFocus}
        onClick={() => {
          setVisible((current) => !current);
        }}
      >
        {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
      </Button>
    </div>
  );
}
