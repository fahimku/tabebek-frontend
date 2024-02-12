import React, { useRef, useState } from 'react';
import CanvasDraw from 'react-canvas-draw';

const BodyChart = () => {
  const canvasRef = useRef(null);
  const [imageUrl, setImageUrl] = useState('');
  const [color, setColor] = useState('#000000'); // Default color
  const [eraserMode, setEraserMode] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      setImageUrl(reader.result);
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const handleUndo = () => {
    if (canvasRef.current) {
      canvasRef.current.undo();
    }
  };

  const handleClear = () => {
    if (canvasRef.current) {
      canvasRef.current.clear();
    }
  };

  const handleColorChange = (event) => {
    setColor(event.target.value);
    setEraserMode(false); // Turn off eraser mode when changing color
  };

  const toggleEraserMode = () => {
    setEraserMode(!eraserMode);
  };

  const handleDownload = () => {
    if (canvasRef.current) {
      const mergedCanvas = document.createElement('canvas');
      const mergedCanvasCtx = mergedCanvas.getContext('2d');

      mergedCanvas.width = 500;
      mergedCanvas.height = 500;

      const image = new Image();
      image.src = imageUrl;
      image.onload = () => {
        mergedCanvasCtx.drawImage(image, 0, 0, mergedCanvas.width, mergedCanvas.height);

        const drawingCanvas = canvasRef.current.canvasContainer.children[1];
        mergedCanvasCtx.globalCompositeOperation = 'source-over'; // Set composite operation to draw over background
        mergedCanvasCtx.drawImage(drawingCanvas, 0, 0, mergedCanvas.width, mergedCanvas.height);

        const mergedImageUrl = mergedCanvas.toDataURL('image/png');

        const a = document.createElement('a');
        a.href = mergedImageUrl;
        a.download = 'body_chart.png';
        a.click();
      };
    }
  };

  return (
    <div >
      <input type="file" onChange={handleFileChange} />
      {imageUrl && (
        <>
          <CanvasDraw
            ref={canvasRef}
            canvasWidth={500}
            canvasHeight={500}
            brushRadius={5}
            lazyRadius={0}
            brushColor={eraserMode ? 'rgba(0,0,0,0)' : color} // Use transparent color for eraser mode
            hideGrid
            imgSrc={imageUrl}
          />
          <button onClick={handleUndo}>Undo</button>
          <button onClick={handleClear}>Clear</button>
          <input type="color" value={color} onChange={handleColorChange} />
          {/* <button onClick={toggleEraserMode}>{eraserMode ? 'Disable Eraser' : 'Enable Eraser'}</button> */}
          <button onClick={handleDownload}>Download</button>
        </>
      )}
    </div>
  );
};

export default BodyChart;
