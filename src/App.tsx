/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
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

Start typing to edit this document!
`;

export default function App() {
  const [content, setContent] = useState(DEFAULT_MARKDOWN);
  const [viewMode, setViewMode] = useState<ViewMode>("split");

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

  return (
    <div className="flex flex-col h-screen w-full bg-white overflow-hidden">
      <Toolbar
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onImport={setContent}
        onExport={handleExport}
      />
      
      <div className="flex-1 overflow-hidden">
        {viewMode === "split" && (
          <div className="flex h-full w-full">
            <div className="w-1/2 h-full">
              <MarkdownEditor value={content} onChange={setContent} />
            </div>
            <div className="w-1/2 h-full">
              <MarkdownPreview content={content} />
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

