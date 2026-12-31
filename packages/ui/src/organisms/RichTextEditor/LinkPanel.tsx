import type { Editor } from '@tiptap/react';
import { useState } from 'react';
import { Button } from '../../atoms/Button/Button';
import { Input } from '../../atoms/Input/Input';
import { FormField } from '../../molecules/FormField/FormField';
import { toHttpsUrl } from './contract';
import { richTextEditorPanelVariants } from './RichTextEditor.variants';

type LinkPanelProps = {
  editor: Editor;
  /** The link under the cursor; empty when there is none. */
  href: string;
  onDone: () => void;
};

/** Not a `<form>`: the editor usually sits inside the app's own form. */
export function LinkPanel({ editor, href, onDone }: LinkPanelProps) {
  const [address, setAddress] = useState(href);
  const [invalid, setInvalid] = useState(false);

  function save() {
    const url = toHttpsUrl(address);
    if (url === null) {
      setInvalid(true);
      return;
    }
    const chain = editor.chain().focus();
    // With nothing selected the address itself becomes the text.
    if (editor.state.selection.empty && !href) {
      const marks = [{ type: 'link', attrs: { href: url } }];
      chain.insertContent({ type: 'text', text: url, marks }).run();
    } else chain.extendMarkRange('link').setLink({ href: url }).run();
    onDone();
  }

  return (
    <div role="group" aria-label="Link" className={richTextEditorPanelVariants()}>
      <FormField
        label="Endereço do link"
        description="Selecione antes o texto que vai virar link."
        error={
          invalid ? 'Digite um endereço completo, como https://www.exemplo.com.br.' : undefined
        }
      >
        <Input
          type="url"
          autoComplete="off"
          placeholder="https://"
          value={address}
          onChange={(event) => {
            setAddress(event.target.value);
            setInvalid(false);
          }}
          onKeyDown={(event) => {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            save();
          }}
        />
      </FormField>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={save}>
          {href ? 'Salvar link' : 'Inserir link'}
        </Button>
        {href ? (
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              editor.chain().focus().extendMarkRange('link').unsetLink().run();
              onDone();
            }}
          >
            Remover link
          </Button>
        ) : null}
      </div>
    </div>
  );
}
