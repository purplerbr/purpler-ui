import type { Editor } from '@tiptap/react';
import { Button } from '../../atoms/Button/Button';
import { ColorField } from '../../molecules/ColorField/ColorField';
import { richTextEditorPanelVariants } from './RichTextEditor.variants';

// Colors of the author's content, not of the interface, so they are not theme tokens.
const COLORS = [
  { value: '#c62828', label: 'Vermelho' },
  { value: '#c2410c', label: 'Laranja' },
  { value: '#2e7d32', label: 'Verde' },
  { value: '#1565c0', label: 'Azul' },
  { value: '#7b1fa2', label: 'Roxo' },
  { value: '#c2185b', label: 'Rosa' },
  { value: '#616161', label: 'Cinza' },
];

export function ColorPanel({ editor, color }: { editor: Editor; color: string | null }) {
  return (
    <div role="group" aria-label="Cor do texto" className={richTextEditorPanelVariants()}>
      <div className="flex flex-wrap items-center gap-1">
        <Button
          size="sm"
          variant="outline"
          aria-pressed={color === null}
          onClick={() => {
            editor
              .chain()
              .focus()
              .setMark('textStyle', { color: null })
              .removeEmptyTextStyle()
              .run();
          }}
        >
          Padrão
        </Button>
        {COLORS.map(({ value, label }) => (
          <Button
            key={value}
            size="icon"
            variant={color === value ? 'secondary' : 'ghost'}
            aria-label={label}
            aria-pressed={color === value}
            onClick={() => {
              editor.chain().focus().setMark('textStyle', { color: value }).run();
            }}
          >
            <span className="size-6 rounded-full border" style={{ backgroundColor: value }} />
          </Button>
        ))}
      </div>
      {/* No focus() here: it would close the picker and interrupt the typing of the code. */}
      <ColorField
        label="Outra cor"
        value={color ?? '#000000'}
        themeLabel="Selecione o texto antes de escolher."
        onChange={(value) => {
          editor.chain().setMark('textStyle', { color: value }).run();
        }}
      />
    </div>
  );
}
