import React, { useEffect, useRef } from 'react';
import Quill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const TextSelectionQuillEditor = ({ value, onChange, customString }) => {
  const quillRef = useRef(null);

  useEffect(() => {
    if (customString) {
      const quill = quillRef.current.getEditor();

      // Save the current selection
      const selection = quill.getSelection();
      if (selection) {
        // Create your custom HTML content (e.g., a span with custom styles)
        const customHtml = customString;

        // Insert the HTML content at the current cursor position
        quill.clipboard.dangerouslyPasteHTML(selection.index, customHtml, 'user');

        // If there was a selection, reset it
        if (selection) {
          quill.setSelection(selection);
        }

        // Reset styles for the programmatically inserted tag
        const cursorPosition = selection ? selection.index : null;
        const spanElement = quill.root.querySelector('.custom-style');

        if (spanElement && cursorPosition !== null) {
          const range = quill.getSelection(true);
          if (range) {
            range.index = cursorPosition;
            range.length = spanElement.innerText.length;
            quill.removeFormat(range);
          }
        }

        // Focus the editor
        quill.focus();
      }
    }
  }, [customString]);

  return (
    <div>
      <Quill style={{


        '.ql-container.ql-snow': {
          border: 'none !important',
          lineHeight: '1.8',
          '.ql-editor': {
            textAlign: 'justify !important',
            padding: '3px !important',
            height: 200,
          },
        },
      }} ref={quillRef} value={value} onChange={onChange} />
      {/* <button onClick={handleAddCustomSpan}>Add Custom Span</button> */}
    </div>
  );
};

export default TextSelectionQuillEditor;
