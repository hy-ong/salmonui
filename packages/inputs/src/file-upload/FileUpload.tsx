'use client';

// FileUpload. A native `<input type="file">` carries the files
// (they submit with the form), a `<button>` drop zone opens the
// picker and accepts drops, and an optional `upload` transport sends each
// file through the queue in ./store.ts. The drag highlight is a DOM
// attribute, never React state.

import { memo, useEffect, useId, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type ChangeEvent, type CSSProperties, type InputHTMLAttributes, type ReactNode, type Ref, type RefObject } from 'react';
import type { LocaleMessage } from '@salmonui/core/format';
import { useFormReset } from '@salmonui/core/internal/form';
import { formatValidationMessage as fill } from '@salmonui/core/validation';
import { useLocale, useLocaleText } from '@salmonui/core/internal/locale';
import { cx, FieldHelp, FieldLabel, FieldStateContext, useField, useRequiredDescription, type FieldCommonProps, type FieldValidationText } from '../internal/field/field.js';
import { controlSpec, LIST_CONTROL, useFormControl } from '@salmonui/core/internal/field/form-control';
import { droppedFiles } from './drop.js';
import { formatFileSize } from './format.js';
import { counted, createFileStore, toEntry, type BeforeClearEvent, type BeforeFileEvent, type BeforeFilesAddEvent, type FileEntry, type FileErrorCode, type FilePreload, type FilesChangeDetails, type FileStatus, type FileStore, type PrepareFile, type RemoveTransport, type UploadTransport } from './store.js';

type CountKey = 'filesAdded' | 'tooMany';
type TextKey = 'browse' | 'uploadAll' | 'clearAll' | 'removeFile' | 'cancelFile' | 'retryFile' | 'previewFile' | 'downloadFile' | 'filesAdded' | Exclude<FileStatus, 'invalid'> | FileErrorCode;

/**
 * Strings: the trigger and buttons, one per status and one
 * per error code; `{0}` is the file name, the limit or the count.
 * `filesAdded` and `tooMany` may be plural forms, chosen for `{0}`.
 */
export type FileUploadLocaleText = FieldValidationText & { readonly [K in TextKey]?: K extends CountKey ? LocaleMessage : string };

export type {} from '@salmonui/core/locale';
declare module '@salmonui/core/locale' {
  interface LocaleCatalog {
    readonly fileUpload?: FileUploadLocaleText | undefined;
  }
}

/** @internal English defaults (read by the locale coverage test). */
export const FILE_UPLOAD_DEFAULT_LOCALE_TEXT: { readonly [K in TextKey]: string } = {
  browse: 'Browse or drop files',
  uploadAll: 'Upload',
  clearAll: 'Clear',
  removeFile: 'Remove {0}',
  cancelFile: 'Cancel {0}',
  retryFile: 'Retry {0}',
  previewFile: 'Preview {0}',
  downloadFile: 'Download {0}',
  rejected: 'File rejected',
  filesAdded: '{0} files added',
  preparing: 'Processing',
  queued: 'Ready',
  uploading: 'Uploading',
  uploaded: 'Uploaded',
  error: 'Upload failed',
  canceled: 'Canceled',
  type: 'File type not allowed',
  tooSmall: 'Smaller than {0}',
  tooLarge: 'Larger than {0}',
  tooMany: 'More than {0} files',
  upload: 'Upload failed',
  remove: 'Remove failed',
};
type Text = { readonly [K in TextKey]: K extends CountKey ? LocaleMessage : string };

/** Argument of `renderFile`. */
export interface FileRenderContext {
  readonly file: FileEntry;
  readonly status: FileStatus;
  readonly progress: number;
  readonly error: FileErrorCode | null;
  /** Localized status or error text. */
  readonly statusText: string;
  /** `formatFileSize(file.size, locale)`. */
  readonly sizeText: string;
  readonly remove: () => void;
  readonly retry: () => void;
  readonly cancel: () => void;
}

/** The `ref` of `FileUpload`. */
export interface FileUploadApi {
  /** The root element. */
  readonly element: HTMLDivElement | null;
  /** Starts queued files (all, or the given ids). */
  upload(ids?: readonly string[]): void;
  cancel(id: string): void;
  retry(id: string): void;
  remove(id: string): void;
  /** Removes every file (`onBeforeClear` can veto). */
  clear(): void;
  getFiles(): readonly FileEntry[];
  /** Opens the file picker. */
  open(): void;
  /** Focuses the drop zone button. */
  focus(): void;
}

type NativeInput = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue' | 'size' | 'className' | 'style' | 'children' | 'accept' | 'multiple'>;

export interface FileUploadProps extends FieldCommonProps, NativeInput {
  /** Controlled list; preloaded entries default to status `'uploaded'`. */
  readonly files?: readonly (FileEntry | FilePreload)[] | undefined;
  readonly defaultFiles?: readonly (FileEntry | FilePreload)[] | undefined;
  readonly onFilesChange?: ((files: readonly FileEntry[], details: FilesChangeDetails) => void) | undefined;
  /** Extensions and MIME types (`'.pdf,image/*'`); other files are `invalid` with error `type`. */
  readonly accept?: string | undefined;
  readonly multiple?: boolean | undefined;
  /** Picks and drops folders (`webkitdirectory`, drops walked recursively). */
  readonly directory?: boolean | undefined;
  /** Bytes; smaller files get error `tooSmall`. */
  readonly minSize?: number | undefined;
  /** Bytes; larger files get error `tooLarge`. */
  readonly maxSize?: number | undefined;
  /** Files beyond the limit get error `tooMany`; with `1`, a new file replaces the old one. */
  readonly maxFiles?: number | undefined;
  /** Checks or converts each picked file before the size and count rules. */
  readonly prepareFile?: PrepareFile | undefined;
  /** How the list looks: rows, rows with thumbnails, or square or round tiles. Default `'text'`. */
  readonly listType?: 'text' | 'picture' | 'picture-card' | 'picture-circle' | undefined;
  /** Makes the thumbnail of a picked file for the picture list types. */
  readonly createThumbnail?: ((file: File) => Promise<string>) | undefined;
  /** Makes file names and tiles open a preview. */
  readonly onPreview?: ((file: FileEntry) => void) | undefined;
  /** Shows a download button on files that have a `url` or a picked file. */
  readonly downloadable?: boolean | undefined;
  /** Replaces the default download. */
  readonly onDownload?: ((file: FileEntry) => void) | undefined;
  /** Adds files pasted anywhere in the document. */
  readonly pasteable?: boolean | undefined;
  /** Whether pressing the drop zone opens the picker. Default `true`. */
  readonly openOnClick?: boolean | undefined;
  /** Whether the drop zone is shown. Default `true`. */
  readonly showTrigger?: boolean | undefined;
  /** Transport; without it the files only submit with the form. */
  readonly upload?: UploadTransport | undefined;
  /** Server removal of uploaded files. */
  readonly remove?: RemoveTransport | undefined;
  /** Uploads as soon as files are added. Default `true`. */
  readonly autoUpload?: boolean | undefined;
  /** Parallel uploads; `1` is sequential. Default unlimited. */
  readonly concurrency?: number | undefined;
  /** Another element that accepts drops. */
  readonly dropTarget?: RefObject<Element | null> | undefined;
  /** `dataTransfer.dropEffect` while dragging over; `'none'` refuses drops. Default `'copy'`. */
  readonly dropEffect?: 'copy' | 'move' | 'link' | 'none' | undefined;
  /** Default `true`. */
  readonly showFileList?: boolean | undefined;
  /** The row of "Upload all" and "Clear all" buttons shown while there are files. Default `true`. */
  readonly showToolbar?: boolean | undefined;
  /** Content of one list item. */
  readonly renderFile?: ((ctx: FileRenderContext) => ReactNode) | undefined;
  /** Content of the drop zone button. */
  readonly renderTrigger?: ((ctx: { readonly open: () => void; readonly text: string }) => ReactNode) | undefined;
  readonly localeText?: FileUploadLocaleText | undefined;
  /**
   * `true` marks the label with the required asterisk
   * (`@salmonui/inputs/form/styles.css`) and adds the required message to
   * the trigger's description, as `required` does, without the native
   * `required` constraint, for a field that must hold a file but may keep the one it
   * already has; `false` opts out under a `Form requiredMark`. Default: the
   * `Form`'s, which marks the label while the field is `required`.
   */
  readonly requiredMark?: boolean | undefined;
  /** Locale of file sizes. Default `'en-US'`. */
  readonly locale?: string | undefined;
  readonly onBeforeFilesAdd?: ((event: BeforeFilesAddEvent) => void) | undefined;
  readonly onBeforeUpload?: ((event: BeforeFileEvent) => void) | undefined;
  readonly onUploadProgress?: ((file: FileEntry) => void) | undefined;
  readonly onUploadSuccess?: ((file: FileEntry, result: unknown) => void) | undefined;
  readonly onUploadError?: ((file: FileEntry, reason: unknown) => void) | undefined;
  readonly onUploadComplete?: ((files: readonly FileEntry[]) => void) | undefined;
  readonly onBeforeRemove?: ((event: BeforeFileEvent) => void) | undefined;
  readonly onBeforeClear?: ((event: BeforeClearEvent) => void) | undefined;
  readonly className?: string | undefined;
  readonly style?: CSSProperties | undefined;
  /** Part classes: `trigger`, `list`, `item`, `label`, `description`, `error`. */
  readonly classNames?: { readonly trigger?: string; readonly list?: string; readonly item?: string; readonly label?: string; readonly description?: string; readonly error?: string } | undefined;
  readonly ref?: Ref<FileUploadApi> | undefined;
}


/** Entries as given when complete, else filled (status `'uploaded'`). */
const normalize = (list: readonly (FileEntry | FilePreload)[], base: string): readonly FileEntry[] => (list.every((e) => e.id !== undefined && e.path !== undefined && e.status !== undefined) ? (list as readonly FileEntry[]) : list.map((e, i) => toEntry(e, `${base}p${i}`)));

const frame = (flush: () => void): (() => void) => {
  const h = requestAnimationFrame(flush);
  return () => cancelAnimationFrame(h);
};

interface Shared {
  readonly text: Text;
  readonly locale: string;
  readonly store: FileStore;
  readonly transport: boolean;
  readonly disabled: boolean;
  readonly props: FileUploadProps;
}

/** Status or error text of an entry. */
function describe(e: FileEntry, { text, locale, props }: Shared): string {
  const key = e.error ?? e.status;
  if (key === 'rejected') {
    const why = e.reason instanceof Error ? e.reason.message : e.reason;
    if (typeof why === 'string' && why) return why;
  }
  return fill(text[key === 'invalid' ? 'type' : key], key === 'tooMany' ? (props.maxFiles ?? 1) : formatFileSize((key === 'tooSmall' ? props.minSize : props.maxSize) ?? 0, locale), undefined, locale);
}

const IMAGE = /\.(avif|bmp|gif|jpe?g|png|svg|webp)([?#]|$)/i;

/** The image of an entry; object URLs are made in an effect and revoked with it. */
function Thumbnail({ entry, create }: { readonly entry: FileEntry; readonly create: FileUploadProps['createThumbnail'] }): ReactNode {
  const given = entry.thumbnailUrl ?? (entry.url !== undefined && (entry.type.startsWith('image/') || IMAGE.test(entry.url)) ? entry.url : undefined);
  const [made, setMade] = useState<string>();
  const maker = useRef(create);
  useLayoutEffect(() => {
    maker.current = create;
  });
  const file = given === undefined ? entry.file : null;
  useEffect(() => {
    if (!file) return;
    let live = true;
    let url: string | undefined;
    if (maker.current) {
      maker.current(file).then(
        (src) => live && setMade(src),
        () => {},
      );
    } else if (file.type.startsWith('image/')) setMade((url = URL.createObjectURL(file)));
    return () => {
      live = false;
      setMade(undefined);
      if (url) URL.revokeObjectURL(url);
    };
  }, [file]);
  const src = given ?? made;
  return (
    <span className="salmon-file-upload-thumbnail" aria-hidden="true">
      {src ? <img src={src} alt="" /> : <span className="salmon-file-upload-icon" />}
    </span>
  );
}

function download(entry: FileEntry): void {
  const made = entry.url === undefined ? URL.createObjectURL(entry.file!) : undefined;
  const link = document.createElement('a');
  link.href = entry.url ?? made!;
  link.download = entry.name;
  link.rel = 'noopener';
  link.click();
  if (made) setTimeout(() => URL.revokeObjectURL(made), 0);
}

/** One list item; memoized so a progress update re-renders only its file. */
const FileItem = memo(function FileItem({ entry, shared }: { readonly entry: FileEntry; readonly shared: Shared }): ReactNode {
  const { text, store, transport, disabled, props } = shared;
  const { id, name, status } = entry;
  const remove = (): void => store.remove(id);
  const retry = (): void => store.retry(id);
  const cancel = (): void => store.cancel(id);
  const statusText = describe(entry, shared);
  const sizeText = formatFileSize(entry.size, shared.locale);
  const listType = props.listType ?? 'text';
  const tile = listType === 'picture-card' || listType === 'picture-circle';
  const onPreview = props.onPreview;
  const preview = onPreview ? () => onPreview(entry) : undefined;
  const nameClass = cx('salmon-file-upload-name', tile && 'salmon-visually-hidden');
  const action = (kind: 'removeFile' | 'retryFile' | 'cancelFile' | 'previewFile' | 'downloadFile', run: () => void, show: boolean): ReactNode =>
    show ? (
      <button type="button" className="salmon-file-upload-action" data-action={kind} aria-label={fill(text[kind], name)} disabled={disabled} onClick={run}>
        <span className="salmon-file-upload-icon" aria-hidden="true" />
      </button>
    ) : null;
  return (
    <li className={cx('salmon-file-upload-item', props.classNames?.item)} data-status={status} data-error={entry.error ?? undefined}>
      {props.renderFile ? (
        props.renderFile({ file: entry, status, progress: entry.progress, error: entry.error, statusText, sizeText, remove, retry, cancel })
      ) : (
        <>
          {listType !== 'text' ? <Thumbnail entry={entry} create={props.createThumbnail} /> : null}
          {!tile && preview ? (
            <button type="button" className={nameClass} disabled={disabled} onClick={preview}>
              {entry.path}
            </button>
          ) : !tile && entry.url !== undefined ? (
            <a className={nameClass} href={entry.url} target="_blank" rel="noopener noreferrer">
              {entry.path}
            </a>
          ) : (
            <span className={nameClass}>{entry.path}</span>
          )}
          <span className={cx('salmon-file-upload-meta', tile && !entry.error && 'salmon-visually-hidden')}>{`${sizeText} · ${statusText}`}</span>
          {status === 'uploading' ? <progress className="salmon-file-upload-progress" value={entry.progress} aria-label={name} /> : null}
          <span className="salmon-file-upload-actions">
            {tile && preview ? action('previewFile', preview, true) : null}
            {tile && !preview && entry.url !== undefined ? (
              <a className="salmon-file-upload-action" data-action="previewFile" href={entry.url} target="_blank" rel="noopener noreferrer" aria-label={fill(text.previewFile, name)}>
                <span className="salmon-file-upload-icon" aria-hidden="true" />
              </a>
            ) : null}
            {action('downloadFile', () => (props.onDownload ?? download)(entry), props.downloadable === true && (entry.url !== undefined || entry.file !== null))}
            {action('retryFile', retry, transport && (status === 'error' || status === 'canceled'))}
            {action('cancelFile', cancel, transport && (status === 'uploading' || status === 'queued'))}
            {action('removeFile', remove, status !== 'uploading')}
          </span>
        </>
      )}
    </li>
  );
});

const DRAG = ['dragenter', 'dragover', 'dragleave', 'drop'] as const;
/** Props the component owns; the rest go to the native input. */
const OWN = 'label description errorMessage invalid validation validateOn size files defaultFiles onFilesChange accept multiple directory minSize maxSize maxFiles upload remove autoUpload concurrency dropTarget dropEffect showFileList showToolbar renderFile renderTrigger localeText requiredMark locale onBeforeFilesAdd onBeforeUpload onUploadProgress onUploadSuccess onUploadError onUploadComplete onBeforeRemove onBeforeClear prepareFile listType createThumbnail onPreview downloadable onDownload pasteable openOnClick showTrigger className style classNames ref onChange disabled'.split(' ');

const FILES_CONTROL = controlSpec(LIST_CONTROL.empty, 'files', 'defaultFiles', 'onFilesChange');

/**
 * File picker with a drop zone, validation, a file list and an optional
 * upload queue. `ref` is a `FileUploadApi`; unknown props go
 * to the native file input, `className` / `style` to the root.
 */
export function FileUpload(ownProps: FileUploadProps): ReactNode {
  const props = useFormControl(ownProps, FILES_CONTROL);
  const { files: controlledFiles, defaultFiles, upload, autoUpload, directory, dropTarget, renderTrigger, classNames, disabled = false } = props;
  const localeText = useLocaleText('fileUpload', props.localeText);
  const locale = useLocale(props.locale) ?? 'en-US';
  const native: Record<string, unknown> = {};
  for (const key in props) if (!OWN.includes(key)) native[key] = props[key as keyof FileUploadProps];
  const base = useId();
  const controlled = useMemo(() => controlledFiles && normalize(controlledFiles, base), [controlledFiles, base]);
  const [defaults] = useState(() => normalize(defaultFiles ?? [], base));
  const [store] = useState(() => {
    let n = 0;
    return createFileStore(controlled ?? defaults, frame, () => `${base}f${n++}`);
  });
  const snap = useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
  const files = controlled ?? snap.files;
  const text = useMemo<Text>(() => ({ ...FILE_UPLOAD_DEFAULT_LOCALE_TEXT, ...localeText }), [localeText]);
  const transport = upload !== undefined;
  const listType = props.listType ?? 'text';
  const tiles = listType === 'picture-card' || listType === 'picture-circle';
  const shared = useMemo<Shared>(() => ({ text, locale, store, transport, disabled, props }), [text, locale, store, transport, disabled, props]);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const field = useField({ ...props, localeText, value: files.filter(counted).length || null, inputRef, focusRef: triggerRef, disabled, revealOnChange: true });
  const hasLabel = props.label != null && props.label !== false;
  // The trigger is a button, which takes no aria-required: the requirement goes into its description.
  const required = useRequiredDescription(field, props.required === true || field.inputProps['aria-required'] === true || props.requiredMark === true, localeText);

  // Latest props for the store and the native listeners (committed, not render-time).
  const latest = useRef(props);
  useLayoutEffect(() => {
    latest.current = props;
    store.setOptions({ ...props, multiple: props.multiple || directory });
  });
  useLayoutEffect(() => {
    if (controlled) store.sync(controlled);
  }, [controlled, store]);
  useEffect(() => store.stop, [store]);

  /** Mirrors the counted files into the native input, so FormData and `required` see them. */
  const syncInput = (): void => {
    const input = inputRef.current;
    const want = store.getSnapshot().files.flatMap((e) => (e.file && counted(e) ? [e.file] : []));
    const have = [...(input?.files ?? [])];
    if (!input || (want.length === have.length && want.every((f, i) => f === have[i]))) return;
    try {
      const data = new DataTransfer();
      for (const f of want) data.items.add(f);
      input.files = data.files;
    } catch {}
  };
  useLayoutEffect(syncInput, [files]);

  useFormReset(inputRef, () => store.reset(controlled ? normalize(latest.current.defaultFiles ?? [], base) : defaults));

  // Drop zone: the button, or `dropTarget`.
  useEffect(() => {
    const target = dropTarget?.current ?? triggerRef.current!;
    const marked = target === triggerRef.current ? [rootRef.current!] : [rootRef.current!, target];
    let depth = 0;
    const mark = (on: boolean): void => marked.forEach((el) => el.toggleAttribute('data-dragging', on));
    const handle = (e: Event): void => {
      const data = (e as DragEvent).dataTransfer;
      const p = latest.current;
      if (p.disabled || !data?.types.includes('Files')) return;
      e.preventDefault();
      if (e.type === 'dragover') data.dropEffect = p.dropEffect ?? 'copy';
      else if (e.type === 'dragenter') depth++ || mark(true);
      else if (e.type === 'dragleave') --depth || mark(false);
      else {
        depth = 0;
        mark(false);
        if (p.dropEffect === 'none') return;
        const out = droppedFiles(data, p.directory === true);
        if (Array.isArray(out)) store.add(out, 'drop');
        else void out.then((list) => store.add(list, 'drop'));
      }
    };
    for (const type of DRAG) target.addEventListener(type, handle);
    return () => {
      for (const type of DRAG) target.removeEventListener(type, handle);
    };
  }, [dropTarget, store, tiles]);

  const pasteable = props.pasteable === true;
  useEffect(() => {
    if (!pasteable) return;
    const paste = (e: ClipboardEvent): void => {
      const files = [...(e.clipboardData?.files ?? [])];
      if (e.defaultPrevented || latest.current.disabled || files.length === 0) return;
      e.preventDefault();
      store.add(files, 'paste');
    };
    document.addEventListener('paste', paste);
    return () => document.removeEventListener('paste', paste);
  }, [pasteable, store]);

  const open = (): void => inputRef.current?.click();
  useImperativeHandle(
    props.ref,
    () => ({
      get element() {
        return rootRef.current;
      },
      upload: store.upload,
      cancel: store.cancel,
      retry: store.retry,
      remove: (id) => store.remove(id, true),
      clear: () => store.clear(true),
      getFiles: () => store.getSnapshot().files,
      open,
      focus: () => triggerRef.current?.focus(),
    }),
    [store],
  );

  const onInputChange = (event: ChangeEvent<HTMLInputElement>): void => {
    props.onChange?.(event);
    store.add([...(event.currentTarget.files ?? [])], 'picker');
    syncInput();
  };

  const say = snap.announce;
  const button = (key: 'uploadAll' | 'clearAll', run: () => void, show: boolean): ReactNode =>
    show ? (
      <button type="button" className="salmon-file-upload-button" data-action={key} disabled={disabled} onClick={run}>
        {text[key]}
      </button>
    ) : null;

  const trigger = (
    <button
      ref={triggerRef}
      type="button"
      className={cx('salmon-file-upload-trigger', classNames?.trigger)}
      disabled={disabled}
      hidden={props.showTrigger === false}
      aria-labelledby={hasLabel ? `${field.labelId} ${base}t` : undefined}
      aria-describedby={required.describedBy}
      aria-invalid={field.inputProps['aria-invalid']}
      onClick={props.openOnClick === false ? undefined : open}
      onBlur={field.onBlur}
    >
      <span id={`${base}t`}>{renderTrigger ? renderTrigger({ open, text: text.browse }) : text.browse}</span>
    </button>
  );
  const toolbar = props.showToolbar !== false && files.length > 0 ? (
      <div className="salmon-file-upload-toolbar">
        {button('uploadAll', () => store.upload(), transport && autoUpload === false && files.some((e) => e.status === 'queued'))}
        {button('clearAll', () => store.clear(), true)}
      </div>
    ) : null;
  const fileList = props.showFileList !== false && files.length > 0 ? (
      <ul role={tiles ? 'list' : undefined} className={cx('salmon-file-upload-list', classNames?.list)} aria-labelledby={hasLabel ? field.labelId : undefined}>
        {files.map((entry) => (
          <FileItem key={entry.id} entry={entry} shared={shared} />
        ))}
      </ul>
    ) : null;

  return (
    <FieldStateContext value={field}>
      <div ref={rootRef} className={cx('salmon-field salmon-file-upload', props.className)} style={props.style} data-size={props.size ?? 'md'} data-list-type={listType === 'text' ? undefined : listType} data-required-mark={props.requiredMark} {...field.rootProps}>
        <FieldLabel field={field} className={classNames?.label}>{props.label}</FieldLabel>
        <input
          {...native}
          {...field.inputProps}
          {...(directory ? { webkitdirectory: '' } : null)}
          ref={inputRef}
          type="file"
          className="salmon-visually-hidden"
          tabIndex={-1}
          aria-hidden="true"
          accept={props.accept}
          multiple={props.multiple || directory}
          disabled={disabled}
          onChange={onInputChange}
        />
        {tiles ? (
          <>
            {toolbar}
            <div className="salmon-file-upload-tiles">
              {fileList}
              {trigger}
            </div>
          </>
        ) : (
          <>
            {trigger}
            {toolbar}
            {fileList}
          </>
        )}
        <div className="salmon-visually-hidden" role="status" aria-live="polite">
          {say === null ? '' : typeof say === 'number' ? fill(text.filesAdded, say, undefined, locale) : `${say.name}: ${describe(say, shared)}`}
        </div>
        {required.part}
        <FieldHelp field={field} description={props.description} classNames={classNames} />
      </div>
    </FieldStateContext>
  );
}
