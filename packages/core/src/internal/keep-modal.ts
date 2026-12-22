/**
 * Shows a modal dialog again when the browser closed it although its owner
 * keeps it open (Escape off, a veto, a pending confirm): Chrome makes a second
 * Escape without a user activation in between not cancelable and closes the
 * dialog. `stays` tells whether the owner still has it open. Returns the unbind.
 */
export function keepModal(el: HTMLDialogElement, stays: () => boolean): () => void {
  let forced: { readonly focused: Element | null } | null = null;
  const onCancel = (event: Event): void => {
    // A file input inside fires a bubbling `cancel` when its picker is dismissed.
    if (event.target === el) forced = event.cancelable ? null : { focused: el.ownerDocument.activeElement };
  };
  const onClose = (): void => {
    const by = forced;
    forced = null;
    if (!by || el.open || !stays()) return;
    el.showModal();
    if (el.contains(by.focused)) (by.focused as HTMLElement).focus({ preventScroll: true });
  };
  el.addEventListener('cancel', onCancel);
  el.addEventListener('close', onClose);
  return () => {
    el.removeEventListener('cancel', onCancel);
    el.removeEventListener('close', onClose);
  };
}
