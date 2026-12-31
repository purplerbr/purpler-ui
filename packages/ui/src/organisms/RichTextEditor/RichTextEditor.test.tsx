import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Editor } from '@tiptap/react';
import { createRef, type RefObject } from 'react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { axe } from 'vitest-axe';
import { FormField } from '../../molecules/FormField/FormField';
import { fromEditorHtml, toEditorHtml, toHttpsUrl } from './contract';
import { EXTENSIONS } from './extensions';
import { RichTextEditor } from './RichTextEditor';

const clean = (content: string) =>
  fromEditorHtml(new Editor({ extensions: EXTENSIONS, content }).getHTML());

// jsdom has no layout; ProseMirror and Radix Select ask for it.
beforeAll(() => {
  const noRects = () => [] as unknown as DOMRectList;
  Range.prototype.getClientRects = noRects;
  Range.prototype.getBoundingClientRect = () => new DOMRect();
  Object.assign(Text.prototype, { getClientRects: noRects });
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.scrollIntoView = () => undefined;
  document.elementFromPoint = () => null;
});

const box = () => screen.getByRole('textbox', { name: 'Descrição' });
const button = (name: string) => screen.getByRole('button', { name });

function setup(value = '<p>oi</p>') {
  const onChange = vi.fn<(html: string) => void>();
  const ref = createRef<{ focus: () => void }>();
  const view = render(
    <form>
      <RichTextEditor ref={ref} aria-label="Descrição" value={value} onChange={onChange} />
    </form>
  );
  const last = () => onChange.mock.lastCall?.[0];
  return { ...view, onChange, ref, last, user: userEvent.setup() };
}

// jsdom cannot map a click to a position, so the text is selected by keyboard shortcut.
async function selectAll(
  user: ReturnType<typeof userEvent.setup>,
  ref: RefObject<{ focus: () => void } | null>
) {
  act(() => {
    ref.current?.focus();
  });
  await waitFor(() => {
    expect(box()).toHaveFocus();
  });
  await user.keyboard('{Control>}a{/Control}');
}

describe('rich text editor value', () => {
  it('keeps every format and drops the attributes Tiptap adds', () => {
    expect(
      clean(
        '<p><strong>a</strong><em>b</em><u>c</u><s>d</s><span style="color: #c62828; font-size: 1.5em">e</span><br>f</p><ol start="3"><li>g</li></ol><table><tbody><tr><th colspan="2">h</th></tr><tr><td data-colwidth="90">i</td><td colspan="99">j</td></tr></tbody></table><p><a href="https://a.com" class="x" title="y" target="_blank">k</a></p>'
      )
    ).toBe(
      '<p><strong>a</strong><em>b</em><u>c</u><s>d</s><span style="color: rgb(198, 40, 40); font-size: 1.5em;">e</span><br>f</p><ol><li><p>g</p></li></ol><table><tbody><tr><th colspan="2"><p>h</p></th></tr><tr><td><p>i</p></td><td><p>j</p></td></tr></tbody></table><p><a href="https://a.com">k</a></p>'
    );
  });

  it('drops media, headings and other styles, keeping the text', () => {
    expect(
      clean(
        '<h1>Oi</h1><p>a<img src="https://a.com/a.png"></p><iframe src="https://a.com"></iframe><video src="https://a.com/a.mp4"></video><embed src="x"><p><span style="color: var(--x); font-size: 11pt; background: red">b</span><a href="http://a.com">c</a><a href="javascript:alert(1)">d</a></p>'
      )
    ).toBe('<p>Oi</p><p>a</p><p>bcd</p>');
  });

  it('keeps blank lines in the middle and drops the last ones', () => {
    expect(clean(toEditorHtml('<p>a</p><p><br></p><p>b</p><p><br></p>'))).toBe(
      '<p>a</p><p><br></p><p>b</p>'
    );
  });

  it.each([
    ['exemplo.com.br/a', 'https://exemplo.com.br/a'],
    ['http://exemplo.com', 'https://exemplo.com'],
    ['https://exemplo.com', 'https://exemplo.com'],
    ['javascript:alert(1)', null],
    ['https://localhost', null],
    ['https:exemplo.com', null],
    ['https:/exemplo.com', null],
    ['//exemplo.com', null],
    ['https://', null],
  ])('reads the address %s', (typed, url) => {
    expect(toHttpsUrl(typed)).toBe(url);
  });
});

describe('RichTextEditor', () => {
  it('has no axe violations and takes its name, help and error from FormField', async () => {
    const { container } = render(
      <FormField label="Descrição" description="Ajuda" error="Erro">
        <RichTextEditor value="<p>a</p>" onChange={vi.fn()} />
      </FormField>
    );
    expect(box()).toHaveAccessibleDescription('Ajuda Erro');
    expect(box()).toHaveAttribute('aria-invalid', 'true');
    expect(await axe(container)).toHaveNoViolations();
  });

  it('formats the selection and reports the HTML', async () => {
    const { user, ref, last } = setup();
    await selectAll(user, ref);

    for (const name of ['Negrito', 'Itálico', 'Sublinhado', 'Riscado']) {
      await user.click(button(name));
    }
    expect(last()).toBe('<p><strong><em><s><u>oi</u></s></em></strong></p>');
    expect(button('Negrito')).toHaveAttribute('aria-pressed', 'true');

    await user.click(button('Desfazer'));
    await user.click(button('Refazer'));
    await user.click(button('Lista com marcadores'));
    expect(last()).toContain('<ul>');
    await user.click(button('Lista numerada'));
    expect(last()).toContain('<ol>');
  });

  it('changes color and size', async () => {
    const { user, ref, last } = setup();
    await selectAll(user, ref);

    await user.click(button('Cor'));
    await user.click(button('Vermelho'));
    expect(last()).toContain('color: rgb(198, 40, 40)');
    await user.click(button('Padrão'));
    expect(last()).toBe('<p>oi</p>');
    // The editor takes the focus back a frame after the click; typing before that lands in the text.
    await waitFor(() => {
      expect(document.activeElement?.getAttribute('contenteditable')).toBe('true');
    });
    await user.type(
      screen.getByLabelText('Outra cor: código da cor'),
      '{Control>}a{/Control}#112233'
    );
    expect(last()).toContain('color: rgb(17, 34, 51)');

    await user.click(screen.getByRole('combobox', { name: 'Tamanho do texto' }));
    await user.click(screen.getByRole('option', { name: 'Grande' }));
    expect(last()).toContain('font-size: 1.25em');
  });

  it('adds, edits and removes a link without submitting the form around it', async () => {
    const { user, ref, last } = setup();
    await selectAll(user, ref);

    await user.click(button('Link'));
    const address = screen.getByLabelText('Endereço do link');
    await user.type(address, 'nada{Enter}');
    expect(screen.getByRole('alert')).toHaveTextContent('endereço completo');
    await user.clear(address);
    await user.type(address, 'exemplo.com{Enter}');
    expect(last()).toBe('<p><a href="https://exemplo.com">oi</a></p>');

    await selectAll(user, ref);
    await user.click(button('Link'));
    await user.click(button('Remover link'));
    expect(last()).toBe('<p>oi</p>');
  });

  it('inserts, grows, shrinks and removes a table', async () => {
    const { user, last } = setup();
    await user.click(button('Tabela'));
    const cells = () => last()?.match(/<t[dh][ >]/g)?.length;
    expect(cells()).toBe(9);
    expect(button('Tabela')).toHaveAttribute('aria-pressed', 'true');
    await user.click(button('Tabela'));
    expect(last()?.match(/<table/g)).toHaveLength(1);
    await user.click(button('Adicionar linha'));
    await user.click(button('Adicionar coluna'));
    expect(cells()).toBe(16);
    await user.click(button('Remover linha'));
    await user.click(button('Remover coluna'));
    expect(cells()).toBe(9);
    await user.click(button('Excluir tabela'));
    expect(last()).not.toContain('<table');
  });

  it('follows a new value and the disabled state without reporting changes', () => {
    const onChange = vi.fn();
    const props = { 'aria-label': 'Descrição', onChange };
    const { rerender } = render(<RichTextEditor {...props} value="<p>a</p>" />);
    rerender(<RichTextEditor {...props} value="<p>novo</p>" disabled />);

    expect(box()).toHaveTextContent('novo');
    expect(box()).toHaveAttribute('contenteditable', 'false');
    expect(box()).toHaveAttribute('aria-disabled', 'true');
    expect(button('Negrito')).toBeDisabled();
    expect(onChange).not.toHaveBeenCalled();
  });
});
