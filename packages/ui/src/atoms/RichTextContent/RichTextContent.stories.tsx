import type { Meta, StoryObj } from '@storybook/react-vite';
import { RichTextContent } from './RichTextContent';

const TEXT =
  '<p><strong>Caneca de cerâmica</strong> feita à mão, com <span style="color: #c62828">acabamento esmaltado</span>.</p><p><span style="font-size: 1.25em">Cuidados</span></p><ul><li><p>Pode ir ao micro-ondas</p></li><li><p>Lavar sem palha de aço</p></li></ul><p><a href="https://example.com">Ver o guia completo</a></p>';
const row = (tag: 'td' | 'th', cells: string[]) =>
  `<tr>${cells.map((cell) => `<${tag}><p>${cell}</p></${tag}>`).join('')}</tr>`;
const WIDE_TABLE = `<table><tbody>${row('th', ['Modelo', 'Capacidade', 'Altura', 'Diâmetro', 'Peso', 'Acabamento'])}${row('td', ['Clássica', '300 ml', '9 cm', '8 cm', '320 g', 'Esmaltado brilhante'])}${row('td', ['Grande', '450 ml', '11 cm', '9 cm', '410 g', 'Esmaltado fosco'])}</tbody></table>`;

const meta = {
  title: 'Atoms/RichTextContent',
  component: RichTextContent,
  tags: ['autodocs'],
  args: { html: TEXT, className: 'max-w-2xl' },
  argTypes: { html: { control: 'text', description: 'HTML já sanitizado pelo servidor' } },
} satisfies Meta<typeof RichTextContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WideTable: Story = { args: { html: WIDE_TABLE } };

export const AllVariants: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="grid max-w-2xl gap-6">
      <RichTextContent html={TEXT} />
      <RichTextContent html={WIDE_TABLE} />
    </div>
  ),
};
