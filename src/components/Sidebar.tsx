import React, { useRef } from "react";
import { FileText, Plus, Upload, Trash2 } from "lucide-react";
import { MarkdownFile } from "../types";

interface SidebarProps {
  files: MarkdownFile[];
  activeFileId: string;
  onFileSelect: (id: string) => void;
  onFileAdd: () => void;
  onFileDelete: (id: string) => void;
  onFilesImport: (newFiles: MarkdownFile[]) => void;
}

export function Sidebar({ files, activeFileId, onFileSelect, onFileAdd, onFileDelete, onFilesImport }: SidebarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const newFiles: MarkdownFile[] = [];
    for (let i = 0; i < fileList.length; i++) {
        const file = fileList[i];
        const content = await file.text();
        newFiles.push({
            id: crypto.randomUUID(),
            name: file.name,
            content
        });
    }
    
    if (newFiles.length > 0) {
        onFilesImport(newFiles);
    }
    
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="w-64 h-full bg-gray-50 border-r border-gray-200 flex flex-col flex-shrink-0">
      <div className="p-3 border-b border-gray-200 flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Files</span>
        <div className="flex items-center space-x-1">
          <button onClick={onFileAdd} className="p-1.5 text-gray-500 hover:bg-gray-200 rounded-md transition-colors" title="New file">
            <Plus className="w-4 h-4" />
          </button>
          <button onClick={() => fileInputRef.current?.click()} className="p-1.5 text-gray-500 hover:bg-gray-200 rounded-md transition-colors" title="Import files">
            <Upload className="w-4 h-4" />
          </button>
          <input type="file" multiple accept=".md,.txt" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto py-2">
        {files.map(file => (
          <div 
            key={file.id} 
            className={`group flex items-center justify-between px-3 py-2 mx-2 rounded-md cursor-pointer transition-colors ${activeFileId === file.id ? 'bg-blue-100 text-blue-900' : 'text-gray-700 hover:bg-gray-200'}`}
            onClick={() => onFileSelect(file.id)}
          >
            <div className="flex items-center space-x-2 overflow-hidden">
                <FileText className={`w-4 h-4 flex-shrink-0 ${activeFileId === file.id ? 'text-blue-600' : 'text-gray-400'}`} />
                <span className="text-sm truncate select-none">{file.name}</span>
            </div>
            {files.length > 1 && (
                <button 
                  onClick={(e) => { e.stopPropagation(); onFileDelete(file.id); }} 
                  className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 rounded transition-all"
                  title="Delete file"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
