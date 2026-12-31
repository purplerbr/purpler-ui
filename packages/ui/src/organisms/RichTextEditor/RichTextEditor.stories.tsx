import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { FormField } from '../../molecules/FormField/FormField';
import { RichTextEditor, type RichTextEditorProps } from './RichTextEditor';

const SAMPLE =
  '<p><strong>Caneca de cerâmica</strong> feita à mão, com <span style="color: #c62828">acabamento esmaltado</span>.</p><p><span style="font-size: 1.25em">Cuidados</span></p><ul><li><p>Pode ir ao micro-ondas</p></li><li><p>Lavar sem palha de aço</p></li></ul><table><tbody><tr><th><p>Medida</p></th><th><p>Valor</p></th></tr><tr><td><p>Altura</p></td><td><p>9 cm</p></td></tr></tbody></table><p><a href="https://example.com">Ver o guia completo</a></p>';

type DemoProps = RichTextEditorProps & { error?: string };

function Controlled({ value, onChange, error, ...props }: DemoProps) {
  const [html, setHtml] = useState(value);
  return (
    <FormField label="Descrição" error={error} className="max-w-3xl">
      <RichTextEditor
        {...props}
        value={html}
        onChange={(next) => {
          setHtml(next);
          onChange(next);
        }}
      />
    </FormField>
  );
}

const meta = {
  title: 'Organisms/RichTextEditor',
  component: RichTextEditor,
  tags: ['autodocs'],
  args: { value: '', onChange: fn() },
  argTypes: {
    value: { control: 'text', description: 'HTML do texto' },
    disabled: { control: 'boolean' },
  },
  render: (args) => <Controlled key={args.value} {...args} />,
} satisfies Meta<typeof RichTextEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};

export const Filled: Story = { args: { value: SAMPLE } };

export const Invalid: Story = {
  render: (args) => <Controlled {...args} error="A descrição ficou longa demais." />,
};

export const Disabled: Story = { args: { value: SAMPLE, disabled: true } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid gap-6">
      <Controlled value="" onChange={fn()} />
      <Controlled value={SAMPLE} onChange={fn()} />
      <Controlled value="" onChange={fn()} error="Escreva a descrição." />
      <Controlled value={SAMPLE} onChange={fn()} disabled />
    </div>
  ),
};
