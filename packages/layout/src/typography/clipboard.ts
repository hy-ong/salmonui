// Writing to the clipboard: the async Clipboard API in a secure context, else
// `document.execCommand('copy')` (pages served over plain http have no API).

/** @internal Rejects when the text did not reach the clipboard. `host` is where the temporary textarea goes. */
export async function copyText(doc: Document, text: string, format: 'text/plain' | 'text/html' = 'text/plain', host: Element = doc.body): Promise<void> {
  const win = doc.defaultView;
  const clipboard = win && win.isSecureContext !== false ? (win.navigator.clipboard as Clipboard | undefined) : undefined;
  if (win && clipboard) {
    if (format === 'text/plain') return clipboard.writeText(text);
    const item = new win.ClipboardItem({
      'text/html': new win.Blob([text], { type: 'text/html' }),
      'text/plain': new win.Blob([text], { type: 'text/plain' }),
    });
    return clipboard.write([item]);
  }
  if (!execCopy(doc, text, format, host)) throw new Error('Copy failed');
}

function execCopy(doc: Document, text: string, format: 'text/plain' | 'text/html', host: Element): boolean {
  const previous = doc.activeElement as HTMLElement | null;
  // Next to the button rather than in <body>: outside a modal dialog nothing can take focus.
  const input = doc.createElement('textarea');
  input.value = text;
  input.readOnly = true;
  input.setAttribute('aria-hidden', 'true');
  input.style.cssText = 'position:fixed;inset-block-start:0;inset-inline-start:0;opacity:0';
  const onCopy = (event: ClipboardEvent): void => {
    event.clipboardData?.setData('text/html', text);
    event.clipboardData?.setData('text/plain', text);
    event.preventDefault();
  };
  host.appendChild(input);
  input.focus({ preventScroll: true });
  input.select();
  if (format === 'text/html') doc.addEventListener('copy', onCopy);
  try {
    return typeof doc.execCommand === 'function' && doc.execCommand('copy');
  } catch {
    return false;
  } finally {
    doc.removeEventListener('copy', onCopy);
    input.remove();
    previous?.focus({ preventScroll: true });
  }
}
