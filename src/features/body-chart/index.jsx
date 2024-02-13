import React, { useEffect, useRef, useState } from 'react';
import CanvasDraw from 'react-canvas-draw';
import {
  Button,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
  Slide,
  Dialog,
  Divider,
  Box,
} from '@mui/material';
import { Delete, SaveAlt, Undo, Close, ZoomIn, ZoomOut } from '@mui/icons-material';
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import RotateLeftIcon from '@mui/icons-material/RotateLeft';
import { logoFirstLatter } from 'src/constants/icons';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const BodyChart = ({ open, setOpen }) => {
  const canvasRef = useRef(null);
  const [imageUrl, setImageUrl] = useState('');
  const [color, setColor] = useState('#000000'); // Default color
  const [eraserMode, setEraserMode] = useState(false);
  // const [open, setOpen] = useState(false);
  const [brushSize, setBrushSize] = useState(1.5);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [zoomLevel, setZoomLevel] = useState(0.5);
  const [windowHeight, setWindowHeight] = useState(window.innerHeight);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
      setWindowHeight(window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {

    if (!open) {
      setImageUrl('');
    }
    
  }, [open]);

  const handleFileChange = (event) => {
    handleClear();
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        const maxWidth = 500; // Set the maximum width for the resized image
        const maxHeight = 500; // Set the maximum height for the resized image

        let width = img.width;
        let height = img.height;

        // Calculate the new dimensions while maintaining the aspect ratio
        if (width > height) {
          if (width > maxWidth) {
            height *= maxWidth / width;
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width *= maxHeight / height;
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        ctx.drawImage(img, 0, 0, width, height);

        // Set the resized image as the canvas background
        setImageUrl(canvas.toDataURL('image/png'));
      };

      img.src = reader.result;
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
  console.log('canvasRef.current', canvasRef.current);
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

  const handleZoomIn = () => {
    setBrushSize(brushSize + 1);
  };

  const handleZoomOut = () => {
    if (brushSize !== 0) {
      setBrushSize(brushSize - 1);
    }
  };

  const handleZoomExtents = () => {
    const canvas = document.querySelector('canvas');
    const canvasWidth = canvas.clientWidth;
    const canvasHeight = canvas.clientHeight;

    const newZoomLevel = Math.min(canvasWidth / canvas.scrollWidth, canvasHeight / canvas.scrollHeight);

    setZoomLevel(newZoomLevel);
  };

  const saveImageBase64 = () => {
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

        // Do something with the base64 representation
        // For example, send it to the server
        sendBase64ToServer(mergedImageUrl);
      };
    }
  };

  const sendBase64ToServer = (base64Data) => {
    // Here you can implement the logic to send the base64 data to your server
    console.log('Sending base64 data to server:', base64Data);
    // You can use fetch or any other method to send the data to the server
    setOpen(false);
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} id="upload-button" />
      <Button variant="contained" color="primary" onClick={handleOpen}>
        Open Body Chart Editor
      </Button>
      <Dialog fullScreen TransitionComponent={Transition} open={open} onClose={handleClose} fullWidth>
        <Box
          sx={{
            overflow: 'hidden',
            minHeight: '500px',
            display: 'flex',
            width: windowWidth + 'px',
            height: windowHeight + 'px' || 500,
            position: 'relative',
          }}
        >
          <Box
            sx={{
              width: '100px',
              p: '1rem',
              height: '100%',
              position: 'absolute',
              top: '10px',
              left: '10px',
              zIndex: '999999999',
            }}
          >
            <Grid
              container
              spacing={2}
              justifyContent="center"
              sx={{ bgcolor: '#e5e5e5', borderRadius: '1rem', pb: '1rem' }}
            >
              <Grid item xs={12} display={'flex'}>
                <img
                  src={logoFirstLatter}
                  style={{
                    marginLeft: '.5rem',
                    height: '35px',
                    width: '35px',
                    backgroundBlendMode: 'color',
                    mixBlendMode: 'darken',
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <label htmlFor="upload-button">
                  <IconButton sx={{ height: '50px', width: '50px' }} variant="contained" component="span">
                    <AddPhotoAlternateIcon sx={{ width: '30px', height: '30px' }} />
                  </IconButton>
                </label>
              </Grid>
              <Grid item xs={12}>
                <IconButton sx={{ height: '50px', width: '50px' }} variant="contained" onClick={handleUndo}>
                  {' '}
                  <Undo sx={{ width: '30px', height: '30px' }} />
                </IconButton>
              </Grid>
              <Grid item xs={12}>
                <IconButton sx={{ height: '50px', width: '50px' }} variant="contained" onClick={handleClear}>
                  <RotateLeftIcon sx={{ width: '30px', height: '30px' }} />
                </IconButton>
              </Grid>
              <Grid item xs={12} sx={{ position: 'relative' }}>
                <input
                  type="color"
                  value={color}
                  onChange={handleColorChange}
                  id="color-picker"
                  style={{ position: 'absolute', top: '2.2rem', left: '2rem', width: '10px', height: '10px' }}
                />
                <label htmlFor="color-picker">
                  <IconButton sx={{ height: '50px', width: '50px' }} variant="contained" component="span">
                    <span
                      style={{
                        borderRadius: '.2rem',
                        backgroundColor: color,
                        width: '24px',
                        height: '24px',
                        display: 'inline-block',
                      }}
                    />
                  </IconButton>
                </label>
              </Grid>
              <Grid item xs={12}>
                <IconButton sx={{ height: '50px', width: '50px' }} variant="contained" onClick={handleDownload}>
                  <SaveAlt sx={{ width: '30px', height: '30px' }} />
                </IconButton>
              </Grid>
              {/* <Grid item xs={12}>
                <IconButton sx={{ height: '50px', width: '50px' }} variant="contained" onClick={handleZoomIn}>
                  <ZoomIn sx={{ width: '30px', height: '30px' }} />
                </IconButton>
              </Grid>
              <Grid item xs={12}>
                <IconButton sx={{ height: '50px', width: '50px' }} variant="contained" onClick={handleZoomOut}>
                  <ZoomOut sx={{ width: '30px', height: '30px' }} />
                </IconButton>
              </Grid> */}
            </Grid>
          </Box>
          <Box
            sx={{
              p: '1rem',
              position: 'absolute',
              bottom: '0',
              right: '5rem',
              zIndex: '999999999',
              display: 'flex',
            }}
          >
            <Button
              onClick={() => setOpen(false)}
              sx={{ mr: '.75rem', width: '5rem', textTransform: 'capitalize' }}
              variant="outlined"
            >
              Cancel
            </Button>
            <Button sx={{ width: '5rem', textTransform: 'capitalize' }} variant="contained" onClick={saveImageBase64}>
              Save
            </Button>
          </Box>
          <Box width={'100%'}>
            {imageUrl ? (
              <>
                {/* Existing content for image display */}
                <Box>
                  <CanvasDraw
                    style={{ cursor: 'pointer' }}
                    clampLinesToDocument={true}
                    ref={canvasRef}
                    canvasWidth={windowWidth}
                    canvasHeight={windowHeight}
                    lazyRadius={10}
                    brushColor={eraserMode ? 'rgba(0,0,0,0)' : color} // Use transparent color for eraser mode
                    imgSrc={imageUrl}
                    enablePanAndZoom={true}
                    brushRadius={brushSize}
                    gridSizeY={50}
                    gridLineWidth={3}
                    gridSizeX={50}
                    // zoomExtents={{ min: 100, max: 10 }}
                    hideInterface={true}
                    loadTimeOffset={10}
                  />
                </Box>
              </>
            ) : (
              <Grid
                height={'99vh'}
                display={'flex'}
                alignItems={'center'}
                justifyContent={'center'}
                item
                xs={12}
                sx={{ textAlign: 'center' }}
              >
                <Typography variant="h4">Please upload an image</Typography>
              </Grid>
            )}
          </Box>
        </Box>
      </Dialog>
    </div>
  );
};

export default BodyChart;
