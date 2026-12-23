import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';
import { AddonGroupsEditor, type AddonGroupsEditorProps } from './AddonGroupsEditor';

const meta = {
  title: 'Organisms/AddonGroupsEditor',
  component: AddonGroupsEditor,
  tags: ['autodocs'],
  args: {
    onChange: fn(),
    value: [
      {
        id: 'extras',
        name: 'Adicionais',
        min: '0',
        max: '3',
        options: [{ id: 'bacon', name: 'Bacon extra', price: '5,00' }],
      },
    ],
  },
  argTypes: { disabled: { control: 'boolean' } },
} satisfies Meta<typeof AddonGroupsEditor>;

export default meta;
type Story = StoryObj<typeof meta>;

function Demo(args: AddonGroupsEditorProps) {
  const [value, setValue] = useState(args.value);
  return <AddonGroupsEditor {...args} value={value} onChange={setValue} />;
}

export const Default: Story = { render: (args) => <Demo {...args} /> };

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-8">
      <Demo {...args} />
      <Demo {...args} errors={{ 'bacon.price': 'Informe um preço válido.' }} />
      <Demo {...args} disabled />
    </div>
  ),
};
