/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Toolbar, ViewMode } from "./components/Toolbar";
import { MarkdownEditor } from "./components/MarkdownEditor";
import { MarkdownPreview } from "./components/MarkdownPreview";
import { Sidebar } from "./components/Sidebar";
import { MarkdownFile } from "./types";

const DEFAULT_MARKDOWN = `# Welcome to MarkFlow

A simple, elegant Markdown editor.

## Features

- **Live Preview:** See your changes instantly.
- **Import/Export:** Easily load and save your \`.md\` files.
- **GitHub Pages Ready:** Export as an SPA and deploy anywhere.

### Tables Support

| Feature | Status |
|---------|--------|
| Editor | ✅ |
| Preview | ✅ |
| Export | ✅ |

### Code Blocks

\`\`\`javascript
function greet() {
  console.log("Hello, world!");
}
\`\`\`

Inline \`code\` is also supported!

Start typing to edit this document!
`;

const STORAGE_KEY_FILES = "markflow_files";
const STORAGE_KEY_ACTIVE_FILE = "markflow_active_file";

export default function App() {
  const [files, setFiles] = useState<MarkdownFile[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_FILES);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved files", e);
      }
    }
    return [{ id: "default", name: "untitled.md", content: DEFAULT_MARKDOWN }];
  });
  
  const [activeFileId, setActiveFileId] = useState<string>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_ACTIVE_FILE);
    if (saved) return saved;
    return "default";
  });
  
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_FILES, JSON.stringify(files));
  }, [files]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_ACTIVE_FILE, activeFileId);
  }, [activeFileId]);

  const activeFile = files.find(f => f.id === activeFileId) || files[0];
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [splitRatio, setSplitRatio] = useState(50);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleExport = () => {
    const blob = new Blob([activeFile.content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = activeFile.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleContentChange = (newContent: string) => {
    setFiles(prev => prev.map(f => f.id === activeFileId ? { ...f, content: newContent } : f));
  };
  
  const handleFileNameChange = (newName: string) => {
    setFiles(prev => prev.map(f => f.id === activeFileId ? { ...f, name: newName } : f));
  };

  const handleFileAdd = () => {
    const newFile = { id: crypto.randomUUID(), name: `untitled-${files.length + 1}.md`, content: "" };
    setFiles(prev => [...prev, newFile]);
    setActiveFileId(newFile.id);
  };
  
  const handleFileDelete = (id: string) => {
    if (files.length <= 1) return;
    const newFiles = files.filter(f => f.id !== id);
    setFiles(newFiles);
    if (activeFileId === id) {
       setActiveFileId(newFiles[0].id);
    }
  };
  
  const handleFilesImport = (newFiles: MarkdownFile[]) => {
    setFiles(prev => [...prev, ...newFiles]);
    setActiveFileId(newFiles[newFiles.length - 1].id);
  };

  const startDrag = () => {
    isDragging.current = true;
    document.body.style.cursor = 'col-resize';
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging.current || !containerRef.current) return;
      
      const containerRect = containerRef.current.getBoundingClientRect();
      const newRatio = ((e.clientX - containerRect.left) / containerRect.width) * 100;
      
      if (newRatio >= 20 && newRatio <= 80) {
        setSplitRatio(newRatio);
      }
    };

    const onMouseUp = () => {
      if (isDragging.current) {
        isDragging.current = false;
        document.body.style.cursor = 'default';
      }
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden">
      {isSidebarOpen && (
        <Sidebar 
          files={files}
          activeFileId={activeFileId}
          onFileSelect={setActiveFileId}
          onFileAdd={handleFileAdd}
          onFileDelete={handleFileDelete}
          onFilesImport={handleFilesImport}
        />
      )}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <Toolbar
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onExport={handleExport}
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          fileName={activeFile.name}
          onFileNameChange={handleFileNameChange}
        />
        
        <div className="flex-1 overflow-hidden h-full w-full">
          {viewMode === "split" && (
            <div className="flex h-full w-full select-none" ref={containerRef}>
              <div className="h-full" style={{ width: `${splitRatio}%` }}>
                <div className="h-full pointer-events-auto">
                  <MarkdownEditor value={activeFile.content} onChange={handleContentChange} />
                </div>
              </div>
              
              <div 
                className="w-1.5 h-full bg-gray-100 hover:bg-blue-400 cursor-col-resize transition-colors flex-shrink-0 z-10 box-border border-x border-gray-200"
                onMouseDown={startDrag}
              />
              
              <div className="h-full" style={{ width: `calc(${100 - splitRatio}% - 6px)` }}>
                <div className="h-full pointer-events-auto overflow-auto">
                  <MarkdownPreview content={activeFile.content} />
                </div>
              </div>
            </div>
          )}

          
          {viewMode === "editor" && (
            <div className="h-full w-full max-w-[60rem] mx-auto">
              <MarkdownEditor value={activeFile.content} onChange={handleContentChange} />
            </div>
          )}
          
          {viewMode === "preview" && (
            <div className="h-full w-full max-w-[90rem] mx-auto border-x border-gray-200 shadow-sm bg-white">
              <MarkdownPreview content={activeFile.content} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

