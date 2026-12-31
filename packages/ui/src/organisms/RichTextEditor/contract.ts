/** Text sizes the editor offers; the normal one has no style. */
export const FONT_SIZES = [
  { value: '0.875em', label: 'Pequeno' },
  { value: '1.25em', label: 'Grande' },
  { value: '1.5em', label: 'Muito grande' },
];

const isSpan = (value: string) => /^(?:[1-9]|1\d|20)$/.test(value);

function keeps(tag: string, name: string, value: string): boolean {
  if (tag === 'A') return name === 'href';
  if (tag === 'SPAN') return name === 'style';
  if (tag === 'TD' || tag === 'TH')
    return (name === 'colspan' || name === 'rowspan') && isSpan(value);
  return false;
}

/** Tiptap adds colgroup, table widths and link or list attributes, which are not part of the value. */
export function fromEditorHtml(html: string): string {
  const { body } = new DOMParser().parseFromString(html, 'text/html');
  for (const node of body.querySelectorAll('colgroup')) node.remove();
  for (const element of body.querySelectorAll('*')) {
    for (const { name, value } of [...element.attributes]) {
      if (!keeps(element.tagName, name, value)) element.removeAttribute(name);
    }
  }
  // A blank line needs a br to show, and the ones at the end go.
  return body.innerHTML.replace(/(?:<p><\/p>)+$/, '').replaceAll('<p></p>', '<p><br></p>');
}

/** The inverse for blank lines: the editor would read that br as a second line. */
export const toEditorHtml = (html: string) => html.replace(/<p><br ?\/?><\/p>/g, '<p></p>');

/** The typed address as an https URL with a domain, or null. People paste it without https. */
export function toHttpsUrl(text: string): string | null {
  const address = text.trim().replace(/^(?:http:\/\/|(?![a-z][a-z\d+.-]*:))/i, 'https://');
  try {
    const { protocol, hostname } = new URL(address);
    const isDomain = /^(?:[a-z\d-]+\.)+(?:[a-z]{2,}|xn--[a-z\d-]+)$/i.test(hostname);
    const isFull = /^https:\/\/[^/]/i.test(address);
    return protocol === 'https:' && isDomain && isFull ? address : null;
  } catch {
    return null;
  }
}
