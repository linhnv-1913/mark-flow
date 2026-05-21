/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Toolbar, ViewMode } from "./components/Toolbar";
import { MarkdownEditor } from "./components/MarkdownEditor";
import { MarkdownPreview } from "./components/MarkdownPreview";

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

export default function App() {
  const [content, setContent] = useState(DEFAULT_MARKDOWN);
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [splitRatio, setSplitRatio] = useState(50);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleExport = () => {
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "document.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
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
    <div className="flex flex-col h-screen w-full bg-white overflow-hidden">
      <Toolbar
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onImport={setContent}
        onExport={handleExport}
      />
      
      <div className="flex-1 overflow-hidden h-full w-full">
        {viewMode === "split" && (
          <div className="flex h-full w-full select-none" ref={containerRef}>
            <div className="h-full" style={{ width: `${splitRatio}%` }}>
              <div className="h-full pointer-events-auto">
                <MarkdownEditor value={content} onChange={setContent} />
              </div>
            </div>
            
            <div 
              className="w-1.5 h-full bg-gray-100 hover:bg-blue-400 cursor-col-resize transition-colors flex-shrink-0 z-10 box-border border-x border-gray-200"
              onMouseDown={startDrag}
            />
            
            <div className="h-full" style={{ width: `calc(${100 - splitRatio}% - 6px)` }}>
              <div className="h-full pointer-events-auto overflow-auto">
                <MarkdownPreview content={content} />
              </div>
            </div>
          </div>
        )}

        
        {viewMode === "editor" && (
          <div className="h-full w-full max-w-4xl mx-auto">
            <MarkdownEditor value={content} onChange={setContent} />
          </div>
        )}
        
        {viewMode === "preview" && (
          <div className="h-full w-full max-w-4xl mx-auto border-x border-gray-200">
            <MarkdownPreview content={content} />
          </div>
        )}
      </div>
    </div>
  );
}

