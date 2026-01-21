
import React, { useEffect, useRef } from 'react';

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
}

declare const SimpleMDE: any;

const MarkdownEditor: React.FC<MarkdownEditorProps> = ({ value, onChange, label }) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const editorRef = useRef<any>(null);

  useEffect(() => {
    if (textareaRef.current && !editorRef.current) {
      editorRef.current = new SimpleMDE({
        element: textareaRef.current,
        initialValue: value,
        spellChecker: false,
        placeholder: "Tulis konten artikel di sini...",
        status: false,
        autosave: {
          enabled: false,
        },
      });

      editorRef.current.codemirror.on('change', () => {
        onChange(editorRef.current.value());
      });
    }

    return () => {
      if (editorRef.current) {
        editorRef.current.toTextArea();
        editorRef.current = null;
      }
    };
  }, []);

  // Sync value externally if changed (e.g., when loading an existing article)
  useEffect(() => {
    if (editorRef.current && value !== editorRef.current.value()) {
      editorRef.current.value(value);
    }
  }, [value]);

  return (
    <div className="space-y-2">
      {label && <label className="block text-sm font-semibold text-gray-700">{label}</label>}
      <div className="prose-sm max-w-none">
        <textarea ref={textareaRef} />
      </div>
    </div>
  );
};

export default MarkdownEditor;
