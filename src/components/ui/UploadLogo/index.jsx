import {
  Avatar,
  Box,
  Button,
  // Slider
} from '@mui/material';
import React, {
  useEffect,
  useState,
  // useCallback
} from 'react';
// import Cropper from 'react-easy-crop';
// import getCroppedImg from '../../../constants/helper';

const UploadLogo = ({ uploadText, sendLogo, isImage, isDelete }) => {
  // const [crop, setCrop] = useState({ x: 0, y: 0 });
  // const [rotation, setRotation] = useState(0);
  // const [zoom, setZoom] = useState(1);
  // const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [logoshow, setlogoshow] = useState(null);

  useEffect(() => {
    if (isDelete) {
      setlogoshow(null);
    }
  }, [isDelete]);
  // console.log(isImage);

  // const onCropComplete = useCallback(
  //   async (croppedArea, croppedAreaPixels) => {
  //     try {
  //       const croppedImage = await getCroppedImg(logoshow, croppedAreaPixels, rotation);
  //       sendLogo(croppedImage);
  //     } catch (e) {
  //       console.error(e);
  //     }
  //     setCroppedAreaPixels(croppedAreaPixels);
  //   },
  //   [croppedAreaPixels]
  // );

  return (
    <Box
      sx={{
        marginBottom: { xs: '10px', xl: '0' },
      }}
    >
      <Box className="cropWrapper">
        <Avatar
          src={logoshow || isImage}
          sx={{
            borderRadius: '0',
            width: '7.8rem',
            height: '7.8rem',
            margin: 'auto',
          }}
        />
        {/* <Cropper
          image={logoshow}
          crop={crop}
          rotation={rotation}
          zoom={zoom}
          style={{
            width: "90%",
            height: "70%",
          }}
          aspect={4 / 3}
          onCropChange={setCrop}
          onRotationChange={setRotation}
          onCropComplete={onCropComplete}
          onZoomChange={setZoom}
        /> */}
        {/* <Slider
          sx={{
            width: "80%",
            paddingTop: "0",
            position: "absolute",
            bottom: "5px",
          }}
          value={zoom}
          min={1}
          max={3}
          step={0.001}
          aria-labelledby="Zoom"
          onChange={(e, zoom) => setZoom(zoom)}
        /> */}
      </Box>
      <Button
        variant="contained"
        component="label"
        sx={{
          width: '8rem',
          marginTop: '10px',
        }}
        onChange={async (e) => {
          const [file] = e.target.files;
          if (file) {
            setlogoshow(URL.createObjectURL(file));

            var reader = new FileReader();
            reader.onloadend = () => {
              reader.result;
              sendLogo(reader?.result);
            };
            reader.readAsDataURL(file);
          }
        }}
      >
        {uploadText}
        <input type="file" hidden />
      </Button>
    </Box>
  );
};

export default UploadLogo;
