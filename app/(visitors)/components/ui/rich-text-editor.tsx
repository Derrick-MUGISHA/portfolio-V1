'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { EditorContent, useEditor, type Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { TextAlign } from '@tiptap/extension-text-align';
import { Image as ImageExtension } from '@tiptap/extension-image';
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Code,
  Image as ImageIcon,
  Indent,
  Italic,
  Link2,
  List,
  ListOrdered,
  Outdent,
  Quote,
  RemoveFormatting,
  Strikethrough,
  Underline,
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}

const HEADING_LEVELS = [1, 2, 3, 4, 5, 6] as const;

// Tailwind can't see into the editor's generated DOM, so content styles are
// declared here as arbitrary variants on the wrapper.
const CONTENT_STYLES = [
  '[&_.tiptap]:min-h-[400px] [&_.tiptap]:p-4 [&_.tiptap]:outline-hidden',
  '[&_.tiptap]:text-white [&_.tiptap]:leading-relaxed',
  '[&_.tiptap_h1]:text-3xl [&_.tiptap_h1]:font-bold [&_.tiptap_h1]:mt-6 [&_.tiptap_h1]:mb-3',
  '[&_.tiptap_h2]:text-2xl [&_.tiptap_h2]:font-bold [&_.tiptap_h2]:mt-5 [&_.tiptap_h2]:mb-3',
  '[&_.tiptap_h3]:text-xl [&_.tiptap_h3]:font-semibold [&_.tiptap_h3]:mt-4 [&_.tiptap_h3]:mb-2',
  '[&_.tiptap_h4]:text-lg [&_.tiptap_h4]:font-semibold [&_.tiptap_h4]:mt-4 [&_.tiptap_h4]:mb-2',
  '[&_.tiptap_h5]:text-base [&_.tiptap_h5]:font-semibold [&_.tiptap_h5]:mt-3 [&_.tiptap_h5]:mb-2',
  '[&_.tiptap_h6]:text-sm [&_.tiptap_h6]:font-semibold [&_.tiptap_h6]:uppercase [&_.tiptap_h6]:tracking-wide [&_.tiptap_h6]:mt-3 [&_.tiptap_h6]:mb-2',
  '[&_.tiptap_p]:my-3',
  '[&_.tiptap_ul]:list-disc [&_.tiptap_ul]:pl-6 [&_.tiptap_ul]:my-3',
  '[&_.tiptap_ol]:list-decimal [&_.tiptap_ol]:pl-6 [&_.tiptap_ol]:my-3',
  '[&_.tiptap_li]:my-1',
  '[&_.tiptap_blockquote]:border-l-4 [&_.tiptap_blockquote]:border-white/30 [&_.tiptap_blockquote]:pl-4 [&_.tiptap_blockquote]:italic [&_.tiptap_blockquote]:text-white/80 [&_.tiptap_blockquote]:my-4',
  '[&_.tiptap_pre]:bg-black/40 [&_.tiptap_pre]:rounded-md [&_.tiptap_pre]:p-3 [&_.tiptap_pre]:my-4 [&_.tiptap_pre]:overflow-x-auto [&_.tiptap_pre]:text-sm',
  '[&_.tiptap_code]:font-mono [&_.tiptap_code]:text-sm',
  '[&_.tiptap_a]:text-blue-400 [&_.tiptap_a]:underline',
  '[&_.tiptap_img]:max-w-full [&_.tiptap_img]:rounded-md [&_.tiptap_img]:my-4',
  '[&_.tiptap_hr]:border-white/20 [&_.tiptap_hr]:my-6',
  '[&_.tiptap_p.is-editor-empty:first-child::before]:text-white/40 [&_.tiptap_p.is-editor-empty:first-child::before]:float-left [&_.tiptap_p.is-editor-empty:first-child::before]:h-0 [&_.tiptap_p.is-editor-empty:first-child::before]:pointer-events-none',
].join(' ');

function ToolbarButton({
  onClick,
  active,
  disabled,
  label,
  children,
}: {
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      aria-pressed={active}
      className={`rounded-sm p-1.5 text-white transition-colors disabled:cursor-not-allowed disabled:opacity-30 ${
        active ? 'bg-white/25' : 'hover:bg-white/10'
      }`}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <span className="mx-1 h-6 w-px bg-white/10" aria-hidden="true" />;
}

function Toolbar({ editor }: { editor: Editor }) {
  // Prompt row for link/image URLs, so we never block on window.prompt.
  const [urlFor, setUrlFor] = useState<'link' | 'image' | null>(null);
  const [url, setUrl] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (urlFor) inputRef.current?.focus();
  }, [urlFor]);

  const openUrlInput = (kind: 'link' | 'image') => {
    setUrl(kind === 'link' ? editor.getAttributes('link').href ?? '' : '');
    setUrlFor(kind);
  };

  const applyUrl = () => {
    const href = url.trim();
    if (urlFor === 'link') {
      if (href) {
        editor
          .chain()
          .focus()
          .extendMarkRange('link')
          .setLink({ href })
          .run();
      } else {
        editor.chain().focus().extendMarkRange('link').unsetLink().run();
      }
    } else if (urlFor === 'image' && href) {
      editor.chain().focus().setImage({ src: href }).run();
    }
    setUrlFor(null);
    setUrl('');
  };

  const headingValue = HEADING_LEVELS.find((level) =>
    editor.isActive('heading', { level }),
  );

  return (
    <div className="rounded-t-md border border-white/10 bg-white/5">
      <div className="flex flex-wrap items-center gap-0.5 p-1.5">
        <select
          value={headingValue ?? ''}
          onChange={(event) => {
            const next = event.target.value;
            if (!next) {
              editor.chain().focus().setParagraph().run();
            } else {
              editor
                .chain()
                .focus()
                .setHeading({ level: Number(next) as 1 | 2 | 3 | 4 | 5 | 6 })
                .run();
            }
          }}
          aria-label="Text style"
          className="mr-1 rounded-sm bg-white/10 px-2 py-1 text-sm text-white outline-hidden [&>option]:bg-neutral-900"
        >
          <option value="">Normal</option>
          {HEADING_LEVELS.map((level) => (
            <option key={level} value={level}>
              Heading {level}
            </option>
          ))}
        </select>

        <ToolbarButton
          label="Bold"
          onClick={() => editor.chain().focus().toggleBold().run()}
          active={editor.isActive('bold')}
        >
          <Bold className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Italic"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          active={editor.isActive('italic')}
        >
          <Italic className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Underline"
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          active={editor.isActive('underline')}
        >
          <Underline className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Strikethrough"
          onClick={() => editor.chain().focus().toggleStrike().run()}
          active={editor.isActive('strike')}
        >
          <Strikethrough className="h-4 w-4" />
        </ToolbarButton>

        <Divider />

        <ToolbarButton
          label="Blockquote"
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          active={editor.isActive('blockquote')}
        >
          <Quote className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Code block"
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          active={editor.isActive('codeBlock')}
        >
          <Code className="h-4 w-4" />
        </ToolbarButton>

        <Divider />

        <ToolbarButton
          label="Bullet list"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editor.isActive('bulletList')}
        >
          <List className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Numbered list"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editor.isActive('orderedList')}
        >
          <ListOrdered className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Decrease indent"
          onClick={() => editor.chain().focus().liftListItem('listItem').run()}
          disabled={!editor.can().liftListItem('listItem')}
        >
          <Outdent className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Increase indent"
          onClick={() => editor.chain().focus().sinkListItem('listItem').run()}
          disabled={!editor.can().sinkListItem('listItem')}
        >
          <Indent className="h-4 w-4" />
        </ToolbarButton>

        <Divider />

        <ToolbarButton
          label="Align left"
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          active={editor.isActive({ textAlign: 'left' })}
        >
          <AlignLeft className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Align center"
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          active={editor.isActive({ textAlign: 'center' })}
        >
          <AlignCenter className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Align right"
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          active={editor.isActive({ textAlign: 'right' })}
        >
          <AlignRight className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Justify"
          onClick={() => editor.chain().focus().setTextAlign('justify').run()}
          active={editor.isActive({ textAlign: 'justify' })}
        >
          <AlignJustify className="h-4 w-4" />
        </ToolbarButton>

        <Divider />

        <ToolbarButton
          label="Link"
          onClick={() => openUrlInput('link')}
          active={editor.isActive('link')}
        >
          <Link2 className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton label="Image" onClick={() => openUrlInput('image')}>
          <ImageIcon className="h-4 w-4" />
        </ToolbarButton>
        <ToolbarButton
          label="Clear formatting"
          onClick={() =>
            editor.chain().focus().unsetAllMarks().clearNodes().run()
          }
        >
          <RemoveFormatting className="h-4 w-4" />
        </ToolbarButton>
      </div>

      {urlFor && (
        <div className="flex items-center gap-2 border-t border-white/10 p-2">
          <input
            ref={inputRef}
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                applyUrl();
              } else if (event.key === 'Escape') {
                event.preventDefault();
                setUrlFor(null);
                setUrl('');
              }
            }}
            placeholder={
              urlFor === 'link'
                ? 'https://example.com (empty to remove link)'
                : 'https://example.com/image.jpg'
            }
            className="flex-1 rounded-sm border border-white/10 bg-white/5 px-2 py-1 text-sm text-white placeholder:text-white/40 outline-hidden focus:border-white/30"
          />
          <button
            type="button"
            onClick={applyUrl}
            className="rounded-sm bg-white/20 px-3 py-1 text-sm text-white hover:bg-white/30"
          >
            Apply
          </button>
          <button
            type="button"
            onClick={() => {
              setUrlFor(null);
              setUrl('');
            }}
            className="rounded-sm px-3 py-1 text-sm text-white/70 hover:bg-white/10"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder,
}: RichTextEditorProps) {
  // Held in a ref so a new onChange identity each render doesn't recreate
  // the editor or rebind the update handler.
  const onChangeRef = useRef(onChange);
  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  // The HTML we last emitted, so the value prop echoing back doesn't
  // reset the document and the caret with it.
  const lastHtml = useRef<string | null>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        link: { openOnClick: false },
      }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      ImageExtension,
    ],
    content: value || '',
    editorProps: {
      attributes: {
        role: 'textbox',
        'aria-multiline': 'true',
        ...(placeholder ? { 'aria-label': placeholder } : {}),
      },
    },
    onUpdate: ({ editor: instance }) => {
      const html = instance.isEmpty ? '' : instance.getHTML();
      lastHtml.current = html;
      onChangeRef.current(html);
    },
  });

  // Follow the value prop when it changes outside the editor, e.g. the post
  // finishing its load from Firestore.
  useEffect(() => {
    if (!editor) return;
    const next = value || '';
    if (next === lastHtml.current) return;
    if (next === (editor.isEmpty ? '' : editor.getHTML())) return;

    lastHtml.current = next;
    editor.commands.setContent(next, { emitUpdate: false });
  }, [editor, value]);

  const containerClass = useCallback(
    () =>
      `rounded-b-md border border-t-0 border-white/10 bg-white/5 ${CONTENT_STYLES}`,
    [],
  );

  if (!editor) {
    return (
      <div className="min-h-[400px] animate-pulse rounded-md border border-white/10 bg-white/5" />
    );
  }

  return (
    <div>
      <Toolbar editor={editor} />
      <div className={containerClass()}>
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
