import React, { useState, useRef } from 'react';

const ArticleEditor = ({ value, onChange, placeholder = 'Write your article here...' }) => {
  const editorRef = useRef(null);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);

  const handleFormat = (format) => {
    document.execCommand(format, false);
    editorRef.current.focus();
    updateButtonStates();
  };

  const updateButtonStates = () => {
    setIsBold(document.queryCommandState('bold'));
    setIsItalic(document.queryCommandState('italic'));
  };

  const handleInput = () => {
    updateButtonStates();
    if (onChange) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text/plain');
    document.execCommand('insertText', false, text);
  };

  return (
    <div className="border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent">
      {/* Toolbar */}
      <div className="border-b border-gray-300 p-2 bg-gray-50 rounded-t-lg">
        <div className="flex space-x-1">
          <button
            type="button"
            onClick={() => handleFormat('bold')}
            className={`p-2 rounded ${
              isBold ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-200'
            }`}
            title="Bold"
          >
            <strong>B</strong>
          </button>
          <button
            type="button"
            onClick={() => handleFormat('italic')}
            className={`p-2 rounded ${
              isItalic ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-200'
            }`}
            title="Italic"
          >
            <em>I</em>
          </button>
          <button
            type="button"
            onClick={() => handleFormat('insertUnorderedList')}
            className="p-2 rounded text-gray-700 hover:bg-gray-200"
            title="Bullet List"
          >
            • List
          </button>
          <button
            type="button"
            onClick={() => handleFormat('insertOrderedList')}
            className="p-2 rounded text-gray-700 hover:bg-gray-200"
            title="Numbered List"
          >
            1. List
          </button>
          <button
            type="button"
            onClick={() => handleFormat('createLink')}
            className="p-2 rounded text-gray-700 hover:bg-gray-200"
            title="Insert Link"
          >
            🔗
          </button>
        </div>
      </div>

      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        className="min-h-48 p-4 prose prose-lg max-w-none focus:outline-none"
        onInput={handleInput}
        onPaste={handlePaste}
        dangerouslySetInnerHTML={{ __html: value }}
        placeholder={placeholder}
      />
    </div>
  );
};

export default ArticleEditor;