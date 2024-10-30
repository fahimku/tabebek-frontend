import React, { useEffect, useRef, useState } from 'react';
import CanvasDraw from 'react-canvas-draw';
import { Button, Grid, IconButton, Typography, Slide, Dialog, Box } from '@mui/material';
import { SaveAlt, Undo } from '@mui/icons-material';
import RotateLeftIcon from '@mui/icons-material/RotateLeft';
import { logoFirstLatter } from 'src/constants/icons';
import CloseIcon from '@mui/icons-material/Close';
import { useDispatch } from 'react-redux';
import { handleBodyCharts } from '../clinical/config/ClinicalSlice';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const BodyChart = ({ open, setOpen, setBase64Img, isMainSection }) => {
  const dispatch = useDispatch();
  const canvasRef = useRef(null);
  const [imageUrl, setImageUrl] = useState('');
  const [color, setColor] = useState('#000000'); // Default color
  const [showEditor, setShowEditor] = useState(false);
  const [eraserMode, setEraserMode] = useState(false);
  const [brushSize, setBrushSize] = useState(1.5);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  // const [zoomLevel, setZoomLevel] = useState(0.5);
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

  const handleFileChange = (file) => {
    handleClear();
    // const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const subWidth = window.innerWidth / 2;
        const subHight = window.innerHeight / 2;
        const maxWidth = subWidth; // Set the maximum width for the resized image
        const maxHeight = subHight; // Set the maximum height for the resized image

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

        setWindowHeight(height);
        setWindowWidth(width);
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

  const handleDownload = () => {
    if (canvasRef.current) {
      const mergedCanvas = document.createElement('canvas');
      const mergedCanvasCtx = mergedCanvas.getContext('2d');

      mergedCanvas.width = windowWidth;
      mergedCanvas.height = windowHeight;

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
  const handleClose = () => {
    setOpen(false);
  };
  // const getImgObj = async (image) => {
  //   const response = await fetch(image);
  //   const blob = await response.blob();
  //   const file = new File([blob], 'image.jpg', { type: blob.type });
  //   return file;
  // };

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
        sendBase64ToServer(mergedImageUrl);
        // As a blob
        // getImgObj(mergedCanvas).then((data) => {
        //   const [file] = data;
        //   console.log(file, 'data');
        //   sendBase64ToServer(file);
        // });
      };
    }
  };

  const sendBase64ToServer = (base64Data) => {
    // Here you can implement the logic to send the base64 data to your server
    // console.log('Sending base64 data to server:', base64Data);

    if (setBase64Img) {
      setBase64Img(base64Data);
    }
    if (isMainSection) {
      dispatch(
        handleBodyCharts({
          check: 'add',
          imgObj: {
            id: '',
            chart: base64Data,
          },
        })
      );
    }
    // You can use fetch or any other method to send the data to the server
    setOpen(false);
  };

  const urlToObject = async (image) => {
    const response = await fetch(image);

    // here image is url/location of image
    const blob = await response.blob();
    const file = new File([blob], 'image.jpg', { type: blob.type });

    setShowEditor(true);
    handleFileChange(file);
  };

  const Template = () => {
    const ImageBx = ({ imgName, link }) => {
      return (
        <Box cursor={'pointer'} height={'23rem'} border={'1px solid #c1c1c1'} borderRadius={'0.5rem'} m={1}>
          <Box sx={{ width: '100%', cursor: 'pointer', height: '20rem', borderBottom: '1px solid #c1c1c1' }}>
            <img
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '0.5rem' }}
              src={`/assets/images/body-charts/${imgName}`}
              alt="body chart images"
              onClick={(e) => urlToObject(e.target.src)}
            />
          </Box>
          <Typography sx={{ cursor: 'pointer', py: 1, textAlign: 'center' }}>{link}</Typography>
        </Box>
      );
    };

    return (
      <>
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="h6" sx={{ cursor: 'pointer', p: 1 }}>
                Choose a chart or create your own
              </Typography>
            </Box>
            <Box>
              <IconButton onClick={() => setOpen(false)} color="error">
                <CloseIcon />
              </IconButton>
            </Box>
          </Box>
          <Box display={'flex'} flexWrap={'wrap'} m={1} pb={1}>
            <ImageBx link={'Feet'} imgName={'feet.png'} />
            <ImageBx link={'Full Body'} imgName={'full-body.png'} />
            <ImageBx link={'Full Body Anterior'} imgName={'full-body-anterior.png'} />
            <ImageBx link={'Full Body Posterior'} imgName={'full-body-posterior.png'} />
            <ImageBx link={'Full Body Left Lateral'} imgName={'full-body-left-lateral.png'} />
            <ImageBx link={'full Body Right Lateral'} imgName={'full-body-right-lateral.png'} />
            <ImageBx link={'Left Foot'} imgName={'left-foot.png'} />
            <ImageBx link={'Right Foot'} imgName={'right-foot.png'} />
            <ImageBx link={'Full Body All'} imgName={'full-body.jpeg'} />
            {/* <Box
              cursor={'pointer'}
              width={280}
              height={'23rem'}
              border={'1px solid #c1c1c1'}
              borderRadius={'0.5rem'}
              m={1}
              display={'flex'}
              justifyContent={'center'}
              flexDirection={'column'}
            >
              <Box>
                <Box
                  sx={{
                    width: '100px',
                    borderRadius: '0.5rem',
                    height: '100px',
                    m: 'auto',
                    border: '1px dashed #c1c1c1',
                    display: 'flex',
                  }}
                >
                  <IconButton sx={{ m: 'auto' }}>
                    <AddIcon sx={{ height: '50px', width: '50px' }} />
                  </IconButton>
                </Box>
              </Box>
            </Box> */}
          </Box>
        </Box>
      </>
    );
  };

  return (
    <div>
      {/* <input type="file" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} id="upload-button" /> */}
      <Dialog fullScreen TransitionComponent={Transition} open={open} onClose={handleClose} fullWidth>
        <Box
          sx={{
            ...(showEditor && { overflow: 'hidden' }),
            // overflowX: 'hidden',
            minHeight: '500px',
            display: 'flex',
            // width: showEditor ? '100%' : windowWidth + 'px',
            // height: windowHeight + 'px' || 500,
            position: 'relative',
          }}
        >
          {showEditor ? (
            <>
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
                  {/* <Grid item xs={12}>
                    <label htmlFor="upload-button">
                      <IconButton sx={{ height: '50px', width: '50px' }} variant="contained" component="span">
                        <AddPhotoAlternateIcon sx={{ width: '30px', height: '30px' }} />
                      </IconButton>
                    </label>
                  </Grid> */}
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

              <Box width={'100%'} display={'flex'} justifyContent={'center'} marginTop={'2rem'}>
                {imageUrl ? (
                  <>
                    {/* Existing content for image display */}
                    <CanvasDraw
                      style={{ cursor: 'pointer', border: '1px solid #c1c1c1' }}
                      clampLinesToDocument={true}
                      ref={canvasRef}
                      canvasWidth={windowWidth}
                      canvasHeight={windowHeight}
                      lazyRadius={10}
                      brushColor={eraserMode ? 'rgba(0,0,0,0)' : color} // Use transparent color for eraser mode
                      imgSrc={imageUrl}
                      enablePanAndZoom={true}
                      brushRadius={brushSize}
                      gridSizeY={10}
                      gridLineWidth={1}
                      gridSizeX={10}
                      // zoomExtents={{ min: 100, max: 10 }}
                      hideInterface={true}
                      loadTimeOffset={10}
                    />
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
            </>
          ) : (
            <Template />
          )}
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
      </Dialog>
    </div>
  );
};

export default BodyChart;
