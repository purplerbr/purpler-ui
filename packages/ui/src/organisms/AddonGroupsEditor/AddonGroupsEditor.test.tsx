import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import {
  AddonGroupsEditor,
  type AddonGroupDraft,
  type AddonGroupsEditorProps,
} from './AddonGroupsEditor';

const GROUP: AddonGroupDraft = {
  id: 'g1',
  name: 'Adicionais',
  min: '0',
  max: '3',
  options: [{ id: 'o1', name: 'Bacon', price: '5,00' }],
};

function Harness({
  initial = [GROUP],
  ...props
}: Partial<AddonGroupsEditorProps> & { initial?: AddonGroupDraft[] }) {
  const [value, setValue] = useState<readonly AddonGroupDraft[]>(initial);
  return <AddonGroupsEditor {...props} value={value} onChange={setValue} />;
}

const click = (name: string) => userEvent.click(screen.getByRole('button', { name }));

describe('AddonGroupsEditor', () => {
  it('names the fields and has no accessibility violations', async () => {
    const { container } = render(<Harness />);

    expect(screen.getByRole('group', { name: 'Grupo Adicionais' })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Opção 1' })).toHaveValue('Bacon');
    expect(screen.getByRole('textbox', { name: 'Preço da opção 1 (R$)' })).toHaveValue('5,00');
    expect(screen.getByText('Opcional')).toBeInTheDocument();
    expect(await axe(container)).toHaveNoViolations();
  });

  it('edits every field and marks a minimum as required', async () => {
    render(<Harness />);
    const type = async (role: 'textbox' | 'spinbutton', name: string, text: string) => {
      const field = screen.getByRole(role, { name });
      await userEvent.clear(field);
      await userEvent.type(field, text);
      expect(field).toHaveDisplayValue(text);
    };

    await type('textbox', 'Nome do grupo', 'Molhos');
    await type('spinbutton', 'Mínimo', '1');
    await type('spinbutton', 'Máximo', '2');
    await type('textbox', 'Opção 1', 'Alho');
    await type('textbox', 'Preço da opção 1 (R$)', '2,50');

    expect(screen.getByText('Obrigatório')).toBeInTheDocument();
  });

  it('adds groups and options, focusing the new name', async () => {
    render(<Harness initial={[]} />);

    await click('Adicionar grupo');
    expect(screen.getByRole('textbox', { name: 'Nome do grupo' })).toHaveFocus();
    await click('Adicionar opção ao grupo 1');
    expect(screen.getByRole('textbox', { name: 'Opção 2' })).toHaveFocus();
  });

  it('removes options and groups without losing the focus', async () => {
    render(<Harness />);

    await click('Remover a opção Bacon');
    expect(screen.getByRole('button', { name: /Adicionar opção/ })).toHaveFocus();
    await click('Remover o grupo Adicionais');
    expect(screen.getByRole('button', { name: 'Adicionar grupo' })).toHaveFocus();
    expect(screen.queryByRole('group')).not.toBeInTheDocument();
  });

  it('shows the messages of the app on their fields', () => {
    render(<Harness errors={{ 'o1.price': 'Preço inválido.', 'g1.options': 'Falta opção.' }} />);
    const group = screen.getByRole('group', { name: 'Grupo Adicionais' });

    expect(screen.getByRole('textbox', { name: /Preço/ })).toHaveAccessibleDescription(
      'Preço inválido.'
    );
    expect(within(group).getByText('Falta opção.')).toHaveAttribute('role', 'alert');
  });

  it('turns everything off', () => {
    render(<Harness disabled />);

    expect(screen.getByRole('button', { name: 'Adicionar grupo' })).toBeDisabled();
    expect(screen.getByRole('textbox', { name: 'Opção 1' })).toBeDisabled();
  });
});
