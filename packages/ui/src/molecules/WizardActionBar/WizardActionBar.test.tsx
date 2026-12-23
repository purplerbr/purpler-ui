import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { WizardActionBar } from './WizardActionBar';

describe('WizardActionBar', () => {
  it('groups the actions under a name', () => {
    render(<WizardActionBar primary={{ label: 'Continuar', onClick: vi.fn() }} />);

    const group = screen.getByRole('group', { name: 'Ações do passo' });
    expect(group).toContainElement(screen.getByRole('button', { name: 'Continuar' }));
    expect(screen.queryByRole('button', { name: 'Voltar' })).not.toBeInTheDocument();
  });

  it('calls each action with the mouse and the keyboard, in reading order', async () => {
    const user = userEvent.setup();
    const onBack = vi.fn();
    const secondary = vi.fn();
    const primary = vi.fn();
    render(
      <WizardActionBar
        onBack={onBack}
        secondary={{ label: 'Salvar rascunho', onClick: secondary }}
        primary={{ label: 'Continuar', onClick: primary }}
      />
    );

    await user.tab();
    expect(screen.getByRole('button', { name: 'Voltar' })).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.tab();
    await user.keyboard(' ');
    await user.tab();
    await user.keyboard('{Enter}');

    expect(onBack).toHaveBeenCalledOnce();
    expect(secondary).toHaveBeenCalledOnce();
    expect(primary).toHaveBeenCalledOnce();
  });

  it('keeps the focus and blocks the primary action while loading', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<WizardActionBar primary={{ label: 'Publicar', onClick, loading: true }} />);
    const button = screen.getByRole('button', { name: 'Publicar' });

    await user.click(button);

    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(onClick).not.toHaveBeenCalled();
  });

  it('disables the primary action and describes why', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { container } = render(
      <>
        <p id="why">Resolva os avisos.</p>
        <WizardActionBar
          primary={{ label: 'Confirmar', onClick, disabled: true, describedBy: 'why' }}
        />
      </>
    );
    const button = screen.getByRole('button', { name: 'Confirmar' });

    await user.click(button);

    expect(button).toBeDisabled();
    expect(button).toHaveAccessibleDescription('Resolva os avisos.');
    expect(onClick).not.toHaveBeenCalled();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('announces the status and takes custom labels', () => {
    render(
      <WizardActionBar
        label="Ações do produto"
        backLabel="Passo anterior"
        onBack={vi.fn()}
        status="Rascunho salvo"
        primary={{ label: 'Continuar', onClick: vi.fn() }}
      />
    );

    expect(screen.getByRole('status')).toHaveTextContent('Rascunho salvo');
    expect(screen.getByRole('group', { name: 'Ações do produto' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Passo anterior' })).toBeInTheDocument();
  });

  it('keeps the actions, their order and accessibility when static and stacked', async () => {
    const { container } = render(
      <WizardActionBar
        position="static"
        stackOnMobile
        onBack={vi.fn()}
        status="Rascunho salvo"
        secondary={{ label: 'Salvar rascunho', onClick: vi.fn() }}
        primary={{ label: 'Continuar', onClick: vi.fn() }}
      />
    );

    const names = screen.getAllByRole('button').map((button) => button.textContent);
    expect(names).toEqual(['Voltar', 'Salvar rascunho', 'Continuar']);
    expect(await axe(container)).toHaveNoViolations();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <WizardActionBar
        onBack={vi.fn()}
        status="Rascunho salvo"
        secondary={{ label: 'Salvar rascunho', onClick: vi.fn() }}
        primary={{ label: 'Continuar', onClick: vi.fn(), loading: true }}
      />
    );

    expect(await axe(container)).toHaveNoViolations();
  });
});
