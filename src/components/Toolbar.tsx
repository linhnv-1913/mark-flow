import React, { useRef } from "react";
import { Download, Upload, Monitor, PenLine, FileText } from "lucide-react";

export type ViewMode = "split" | "editor" | "preview";

interface ToolbarProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onImport: (content: string) => void;
  onExport: () => void;
}

export function Toolbar({ viewMode, onViewModeChange, onImport, onExport }: ToolbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (typeof content === "string") {
        onImport(content);
      }
    };
    reader.readAsText(file);
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200">
      <div className="flex items-center space-x-2">
        <FileText className="w-5 h-5 text-gray-800" />
        <h1 className="font-semibold text-gray-800 text-lg tracking-tight">MarkFlow</h1>
      </div>

      <div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => onViewModeChange("editor")}
          className={`flex items-center px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            viewMode === "editor" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-900 hover:bg-gray-200"
          }`}
          title="Editor Only"
        >
          <PenLine className="w-4 h-4 mr-2" />
          Edit
        </button>
        <button
          onClick={() => onViewModeChange("split")}
          className={`flex items-center px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            viewMode === "split" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-900 hover:bg-gray-200"
          }`}
          title="Split View"
        >
          <Monitor className="w-4 h-4 mr-2" />
          Split
        </button>
        <button
          onClick={() => onViewModeChange("preview")}
          className={`flex items-center px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            viewMode === "preview" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-900 hover:bg-gray-200"
          }`}
          title="Preview Only"
        >
          <FileText className="w-4 h-4 mr-2" />
          Preview
        </button>
      </div>

      <div className="flex items-center space-x-2">
        <input
          type="file"
          accept=".md,.txt"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center px-3 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <Upload className="w-4 h-4 mr-2" />
          Import
        </button>
        <button
          onClick={onExport}
          className="flex items-center px-3 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 transition-colors"
        >
          <Download className="w-4 h-4 mr-2" />
          Export
        </button>
      </div>
    </div>
  );
}
