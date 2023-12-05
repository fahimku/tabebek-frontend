import React, { useState, useRef } from 'react';

function InputWithBackspaceRemoval() {
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef(null);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Backspace' && inputValue === '') {
      // Handle backspace press with empty input
      removeLastBlock();
    }
  };

  const removeLastBlock = () => {
    setInputValue((prevValue) => prevValue.slice(0, 5));
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder="Type and press backspace"
      />
    </div>
  );
}

export default InputWithBackspaceRemoval;
