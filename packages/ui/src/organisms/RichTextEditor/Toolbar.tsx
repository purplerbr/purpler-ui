import { useEditorState, type Editor } from '@tiptap/react';
import {
  Bold,
  Italic,
  Link,
  List,
  ListOrdered,
  Palette,
  Redo2,
  Strikethrough,
  Table,
  Underline,
  Undo2,
  type LucideIcon,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '../../atoms/Button/Button';
import { Text } from '../../atoms/Text/Text';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../atoms/Tooltip/Tooltip';
import { Select } from '../../molecules/Select/Select';
import { ColorPanel } from './ColorPanel';
import { FONT_SIZES } from './contract';
import { LinkPanel } from './LinkPanel';
import { richTextEditorToolbarVariants } from './RichTextEditor.variants';

type ToolButtonProps = {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  pressed?: boolean;
  disabled?: boolean;
};

function ToolButton({ icon: Icon, label, onClick, pressed, disabled }: ToolButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild action>
        <Button
          variant={pressed ? 'secondary' : 'ghost'}
          size="icon"
          aria-label={label}
          aria-pressed={pressed}
          disabled={disabled}
          onClick={onClick}
        >
          <Icon aria-hidden="true" />
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

function TablePanel({ editor }: { editor: Editor }) {
  const chain = () => editor.chain().focus();
  const actions = [
    { label: 'Adicionar linha', run: () => chain().addRowAfter().run() },
    { label: 'Adicionar coluna', run: () => chain().addColumnAfter().run() },
    { label: 'Remover linha', run: () => chain().deleteRow().run() },
    { label: 'Remover coluna', run: () => chain().deleteColumn().run() },
    { label: 'Excluir tabela', run: () => chain().deleteTable().run() },
  ];
  return (
    <div
      role="group"
      aria-label="Editar tabela"
      className="flex flex-wrap items-center gap-2 border-t p-2"
    >
      <Text as="span" size="small" tone="muted" aria-hidden="true">
        Editar tabela:
      </Text>
      {actions.map(({ label, run }) => (
        <Button key={label} size="sm" variant="outline" onClick={run}>
          {label}
        </Button>
      ))}
    </div>
  );
}

export function Toolbar({ editor }: { editor: Editor }) {
  const [panel, setPanel] = useState<'color' | 'link' | null>(null);
  const sizeChosen = useRef(false);
  const active = useEditorState({
    editor,
    selector: ({ editor }) => {
      const style = editor.getAttributes('textStyle') as { color?: string; fontSize?: string };
      return {
        bold: editor.isActive('bold'),
        italic: editor.isActive('italic'),
        underline: editor.isActive('underline'),
        strike: editor.isActive('strike'),
        bulletList: editor.isActive('bulletList'),
        orderedList: editor.isActive('orderedList'),
        table: editor.isActive('table'),
        href: (editor.getAttributes('link') as { href?: string }).href ?? '',
        color: style.color ?? null,
        fontSize: style.fontSize ?? '',
        canUndo: editor.can().undo(),
        canRedo: editor.can().redo(),
      };
    },
  });
  const chain = () => editor.chain().focus();
  const toggle = (next: 'color' | 'link') => {
    setPanel(panel === next ? null : next);
  };
  const panelButton = (name: 'color' | 'link', Icon: LucideIcon, label: string) => (
    <Button
      variant={panel === name ? 'secondary' : 'ghost'}
      aria-expanded={panel === name}
      onClick={() => {
        toggle(name);
      }}
    >
      <Icon aria-hidden="true" />
      {label}
    </Button>
  );

  return (
    <>
      <div
        role="group"
        aria-label="Formatação do texto"
        className={richTextEditorToolbarVariants()}
      >
        <Select
          className="w-44"
          aria-label="Tamanho do texto"
          allLabel="Normal"
          options={FONT_SIZES}
          value={active.fontSize}
          // The closed list gives the focus back to its button; a choice sends it on to the text.
          onFocus={() => {
            if (sizeChosen.current) editor.commands.focus();
            sizeChosen.current = false;
          }}
          onValueChange={(size) => {
            sizeChosen.current = true;
            chain()
              .setMark('textStyle', { fontSize: size || null })
              .removeEmptyTextStyle()
              .run();
          }}
        />
        <div className="flex gap-1">
          <ToolButton
            icon={Bold}
            label="Negrito"
            pressed={active.bold}
            onClick={() => chain().toggleBold().run()}
          />
          <ToolButton
            icon={Italic}
            label="Itálico"
            pressed={active.italic}
            onClick={() => chain().toggleItalic().run()}
          />
          <ToolButton
            icon={Underline}
            label="Sublinhado"
            pressed={active.underline}
            onClick={() => chain().toggleUnderline().run()}
          />
          <ToolButton
            icon={Strikethrough}
            label="Riscado"
            pressed={active.strike}
            onClick={() => chain().toggleStrike().run()}
          />
        </div>
        <div className="flex gap-1">
          <ToolButton
            icon={List}
            label="Lista com marcadores"
            pressed={active.bulletList}
            onClick={() => chain().toggleBulletList().run()}
          />
          <ToolButton
            icon={ListOrdered}
            label="Lista numerada"
            pressed={active.orderedList}
            onClick={() => chain().toggleOrderedList().run()}
          />
        </div>
        <div className="flex flex-wrap gap-1">
          {panelButton('color', Palette, 'Cor')}
          {panelButton('link', Link, 'Link')}
          <Button
            variant={active.table ? 'secondary' : 'ghost'}
            aria-pressed={active.table}
            onClick={() => {
              // Inside a table it only shows where the cursor is: no table within a table.
              if (!active.table) chain().insertTable({ rows: 3, cols: 3 }).run();
            }}
          >
            <Table aria-hidden="true" />
            Tabela
          </Button>
        </div>
        <div className="flex gap-1">
          <ToolButton
            icon={Undo2}
            label="Desfazer"
            disabled={!active.canUndo}
            onClick={() => chain().undo().run()}
          />
          <ToolButton
            icon={Redo2}
            label="Refazer"
            disabled={!active.canRedo}
            onClick={() => chain().redo().run()}
          />
        </div>
      </div>
      {panel === 'color' ? <ColorPanel editor={editor} color={active.color} /> : null}
      {panel === 'link' ? (
        <LinkPanel
          key={active.href}
          editor={editor}
          href={active.href}
          onDone={() => {
            setPanel(null);
          }}
        />
      ) : null}
      {active.table ? <TablePanel editor={editor} /> : null}
    </>
  );
}
