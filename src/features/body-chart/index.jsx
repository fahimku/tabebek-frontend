import React, { useRef, useState } from 'react';
import CanvasDraw from 'react-canvas-draw';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from '@mui/material';
import { Delete, SaveAlt, Undo, FormatColorText, Brush, Close } from '@mui/icons-material';

const BodyChart = () => {
  const canvasRef = useRef(null);
  const [imageUrl, setImageUrl] = useState('');
  const [color, setColor] = useState('#000000'); // Default color
  const [eraserMode, setEraserMode] = useState(false);
  const [open, setOpen] = useState(false);

  const handleFileChange = (event) => {
    handleClear();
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

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} id="upload-button" />
      <Button variant="contained" color="primary" onClick={handleOpen}>
        Open Body Chart Editor
      </Button>
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xxl">
        <Grid sx={{ minHeight: '500px', p: '1rem' }} container spacing={2}>
          <Grid item xs={12}>
            <Grid container spacing={2} justifyContent="center">
              <Grid item>
                <label htmlFor="upload-button">
                  <Button variant="contained" component="span" startIcon={<Brush />}>
                    Upload Image
                  </Button>
                </label>
              </Grid>
              <Grid item>
                <Button variant="contained" startIcon={<Undo />} onClick={handleUndo}>
                  Undo
                </Button>
              </Grid>
              <Grid item>
                <Button variant="contained" startIcon={<Delete />} onClick={handleClear}>
                  Clear
                </Button>
              </Grid>
              <Grid item sx={{ position: 'relative' }}>
                <input
                  type="color"
                  value={color}
                  onChange={handleColorChange}
                  // style={{ display: 'none' }}
                  id="color-picker"
                  style={{ position: 'absolute', top: '1.2rem', left: '1rem' }}
                />
                <label htmlFor="color-picker">
                  <Button
                    variant="contained"
                    component="span"
                    startIcon={
                      <span
                        style={{
                          borderRadius: '.2rem',
                          backgroundColor: color,
                          width: '24px',
                          height: '24px',
                          display: 'inline-block',
                        }}
                      />
                    }
                  >
                    Pick Color
                  </Button>
                </label>
              </Grid>
              <Grid item>
                <Button variant="contained" startIcon={<SaveAlt />} onClick={handleDownload}>
                  Download
                </Button>
              </Grid>
            </Grid>
          </Grid>
          {imageUrl ? (
            <>
              {/* Existing content for image display */}
              <Grid item xs={12}>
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
              </Grid>
            </>
          ) : (
            <Grid item xs={12} sx={{ textAlign: 'center' }}>
              <Typography variant="body1">Please upload an image</Typography>
            </Grid>
          )}
        </Grid>
      </Dialog>
    </div>
  );
};

export default BodyChart;
