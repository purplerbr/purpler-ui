import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { FormField } from '../FormField/FormField';
import { PasswordInput } from './PasswordInput';

const getPassword = () => screen.getByLabelText('Senha');
const getToggle = () => screen.getByRole('button', { name: 'Mostrar senha' });

describe('PasswordInput', () => {
  it('starts hidden and toggles between password and text with aria-pressed', async () => {
    const user = userEvent.setup();
    render(<PasswordInput aria-label="Senha" />);
    const input = getPassword();

    expect(input).toHaveAttribute('type', 'password');
    expect(getToggle()).toHaveAttribute('aria-pressed', 'false');
    expect(getToggle()).toHaveAttribute('aria-controls', input.id);
    expect(getToggle()).toHaveAttribute('type', 'button');

    await user.click(getToggle());
    expect(input).toHaveAttribute('type', 'text');
    expect(getToggle()).toHaveAttribute('aria-pressed', 'true');

    await user.click(getToggle());
    expect(input).toHaveAttribute('type', 'password');
    expect(getToggle()).toHaveAttribute('aria-pressed', 'false');
  });

  it('keeps the focus in the field when the toggle is clicked', async () => {
    const user = userEvent.setup();
    render(<PasswordInput aria-label="Senha" />);

    await user.type(getPassword(), 'segredo');
    await user.click(getToggle());
    await user.keyboard('1');

    expect(getPassword()).toHaveFocus();
    expect(getPassword()).toHaveValue('segredo1');
  });

  it('is operable with the keyboard: Tab reaches the toggle, Space and Enter toggle it', async () => {
    const user = userEvent.setup();
    render(<PasswordInput aria-label="Senha" />);

    await user.tab();
    expect(getPassword()).toHaveFocus();
    await user.tab();
    expect(getToggle()).toHaveFocus();

    await user.keyboard(' ');
    expect(getPassword()).toHaveAttribute('type', 'text');
    await user.keyboard('{Enter}');
    expect(getPassword()).toHaveAttribute('type', 'password');
  });

  it('hides the password again on submit without submitting from the toggle', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: SubmitEvent) => {
      event.preventDefault();
    });
    render(
      <form aria-label="Entrar">
        <PasswordInput aria-label="Senha" autoComplete="current-password" />
        <button type="submit">Entrar</button>
      </form>
    );
    screen.getByRole('form', { name: 'Entrar' }).addEventListener('submit', onSubmit);

    await user.click(getToggle());
    expect(onSubmit).not.toHaveBeenCalled();
    expect(getPassword()).toHaveAttribute('type', 'text');

    await user.click(screen.getByRole('button', { name: 'Entrar' }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(getPassword()).toHaveAttribute('type', 'password');
    expect(getPassword()).toHaveAttribute('autocomplete', 'current-password');
  });

  it('disables the toggle with the field', async () => {
    const user = userEvent.setup();
    render(<PasswordInput aria-label="Senha" disabled />);

    await user.tab();

    expect(document.body).toHaveFocus();
    expect(getPassword()).toBeDisabled();
    expect(getToggle()).toBeDisabled();
  });

  it('forwards the ref and the register props to the input', async () => {
    const user = userEvent.setup();
    const ref = { current: null as HTMLInputElement | null };
    const onChange = vi.fn();
    render(<PasswordInput ref={ref} aria-label="Senha" name="password" onChange={onChange} />);

    await user.type(getPassword(), 'abc');

    expect(ref.current).toBe(getPassword());
    expect(getPassword()).toHaveAttribute('name', 'password');
    expect(onChange).toHaveBeenCalledTimes(3);
  });

  it('takes the id, name, description and error from a FormField', () => {
    render(
      <FormField label="Senha" description="Pelo menos 8 caracteres" error="Senha incorreta">
        <PasswordInput />
      </FormField>
    );

    expect(getPassword()).toBeInvalid();
    expect(getPassword()).toHaveAccessibleDescription('Pelo menos 8 caracteres Senha incorreta');
    expect(getToggle()).toHaveAttribute('aria-controls', getPassword().id);
  });

  it('has no accessibility violations hidden, shown, invalid or disabled', async () => {
    const user = userEvent.setup();
    const { container, unmount } = render(
      <div>
        <PasswordInput aria-label="Senha antiga" aria-invalid />
        <PasswordInput aria-label="Senha desativada" disabled />
      </div>
    );
    expect(await axe(container)).toHaveNoViolations();
    unmount();

    const shown = render(<PasswordInput aria-label="Senha" />);
    expect(await axe(shown.container)).toHaveNoViolations();
    await user.click(getToggle());
    expect(await axe(shown.container)).toHaveNoViolations();
  });
});
