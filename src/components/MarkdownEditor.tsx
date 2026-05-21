import React from "react";

interface MarkdownEditorProps {
  value: string;
  onChange: (value: string) => void;
}

export function MarkdownEditor({ value, onChange }: MarkdownEditorProps) {
  return (
    <div className="w-full h-full flex flex-col bg-gray-50 border-r border-gray-200">
      <textarea
        className="flex-1 w-full p-8 bg-transparent text-gray-800 font-mono text-sm leading-relaxed resize-none focus:outline-none focus:ring-0"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type your markdown here..."
        spellCheck="false"
      />
    </div>
  );
}
