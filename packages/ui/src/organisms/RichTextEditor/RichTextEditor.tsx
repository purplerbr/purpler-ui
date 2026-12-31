import { EditorContent, useEditor } from '@tiptap/react';
import { useEffect, useImperativeHandle, useRef, type Ref } from 'react';
import { richTextContentVariants } from '../../atoms/RichTextContent/RichTextContent.variants';
import { cn } from '../../utils/cn';
import { fromEditorHtml, toEditorHtml } from './contract';
import { EXTENSIONS } from './extensions';
import { richTextEditorContentVariants, richTextEditorVariants } from './RichTextEditor.variants';
import { Toolbar } from './Toolbar';

export type RichTextEditorProps = {
  /** HTML; an empty text is `''`. */
  value: string;
  onChange: (html: string) => void;
  onBlur?: (() => void) | undefined;
  disabled?: boolean | undefined;
  /** Gives `focus()`, which react-hook-form calls on an invalid field. */
  ref?: Ref<{ focus: () => void }> | undefined;
  className?: string | undefined;
  /** Name it with a `FormField` (label, help and error) or `aria-label`. */
  id?: string | undefined;
  'aria-label'?: string | undefined;
  'aria-labelledby'?: string | undefined;
  'aria-describedby'?: string | undefined;
  'aria-invalid'?: boolean | undefined;
};

/** Formatted text as HTML: styles, size, color, lists, https links and simple tables; no media.
 * Heavy (Tiptap): load it with `lazy`. The server must still sanitize the value. */
export function RichTextEditor({
  value,
  onChange,
  onBlur,
  disabled = false,
  ref,
  className,
  id,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  'aria-invalid': invalid,
}: RichTextEditorProps) {
  const lastValue = useRef(value);
  const editor = useEditor({
    extensions: EXTENSIONS,
    content: toEditorHtml(value),
    editable: !disabled,
    // A CSP may block injected style tags; the base rules are in styles.css.
    injectCSS: false,
    editorProps: {
      attributes: {
        role: 'textbox',
        'aria-multiline': 'true',
        class: cn(richTextContentVariants(), richTextEditorContentVariants()),
        ...(id && { id }),
        ...(label && { 'aria-label': label }),
        ...(labelledBy && { 'aria-labelledby': labelledBy }),
        ...(describedBy && { 'aria-describedby': describedBy }),
        ...(invalid && { 'aria-invalid': 'true' }),
        ...(disabled && { 'aria-disabled': 'true' }),
      },
      // Without this the browser would leave the page to open a dropped file.
      handleDrop: (_, event) => {
        if (!event.dataTransfer?.files.length) return false;
        event.preventDefault();
        return true;
      },
    },
    onUpdate: ({ editor }) => {
      lastValue.current = editor.isEmpty ? '' : fromEditorHtml(editor.getHTML());
      onChange(lastValue.current);
    },
    onBlur: () => onBlur?.(),
  });

  useEffect(() => {
    editor.setEditable(!disabled, false);
  }, [editor, disabled]);

  // Text that did not come from typing, such as a loaded draft; it can be undone.
  useEffect(() => {
    if (value === lastValue.current) return;
    lastValue.current = value;
    editor.commands.setContent(toEditorHtml(value), { emitUpdate: false });
  }, [editor, value]);

  useImperativeHandle(ref, () => ({ focus: () => editor.commands.focus() }), [editor]);

  return (
    <div data-slot="rich-text-editor" className={cn(richTextEditorVariants(), className)}>
      <fieldset disabled={disabled} className="min-w-0 border-b">
        <Toolbar editor={editor} />
      </fieldset>
      <EditorContent editor={editor} />
    </div>
  );
}
