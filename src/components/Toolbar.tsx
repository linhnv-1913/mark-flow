import React from "react";
import { Download, Monitor, PenLine, FileText, PanelLeft, PanelLeftClose } from "lucide-react";

export type ViewMode = "split" | "editor" | "preview";

interface ToolbarProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onExport: () => void;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  fileName: string;
  onFileNameChange: (newName: string) => void;
}

export function Toolbar({ viewMode, onViewModeChange, onExport, isSidebarOpen, onToggleSidebar, fileName, onFileNameChange }: ToolbarProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200">
      <div className="flex items-center space-x-2">
        <button onClick={onToggleSidebar} className="p-1.5 text-gray-500 hover:bg-gray-100 rounded-md transition-colors" title="Toggle Sidebar">
          {isSidebarOpen ? <PanelLeftClose className="w-5 h-5" /> : <PanelLeft className="w-5 h-5" />}
        </button>
        <FileText className="w-5 h-5 text-gray-800" />
        <input 
          type="text" 
          value={fileName}
          onChange={(e) => onFileNameChange(e.target.value)}
          className="font-semibold text-gray-800 text-lg tracking-tight bg-transparent border-none focus:outline-none focus:ring-2 focus:ring-blue-100 rounded px-1 min-w-[150px]"
        />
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
