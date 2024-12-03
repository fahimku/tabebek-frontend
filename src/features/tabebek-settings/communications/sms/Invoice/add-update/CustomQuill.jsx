import React, { useRef } from 'react';
import Quill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const CustomQuillEditor = () => {
  const quillRef = useRef(null);

  const handleAddCustomSpan = () => {
    const quill = quillRef.current.getEditor();

    // Save the current selection
    const selection = quill.getSelection();

    // Create your custom HTML content (e.g., a span with custom styles)
    const customHtml = `<span style='color: #006b8a; background-color: #deeef3;' class='custom-style' contenteditable="false">Custom Span Content </span> `;

    // Insert the HTML content at the current cursor position
    quill.clipboard.dangerouslyPasteHTML(selection.index, customHtml, 'user');

    // If there was a selection, reset it
    if (selection) {
      quill.setSelection(selection);
    }

    // Reset styles for the programmatically inserted tag
    const cursorPosition = selection ? selection.index : null;
    const spanElement = quill.root.querySelector('.custom-style');
    console.log(spanElement);

    if (spanElement && cursorPosition !== null) {
      const range = quill.getSelection(true);
      range.index = cursorPosition;
      range.length = spanElement.innerText.length;
      quill.removeFormat(range);
    }

    // Focus the editor
    quill.focus();
  };

  return (
    <div>
      <Quill ref={quillRef} />
      <button onClick={handleAddCustomSpan}>Add Custom Span</button>
    </div>
  );
};

export default CustomQuillEditor;
