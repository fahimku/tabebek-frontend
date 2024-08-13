import { useState, useEffect } from 'react';
import { Box, CircularProgress } from '@mui/material';
import { PDFViewer } from '@react-pdf/renderer';

const WhatsAppPrint = ({ child, loading }) => {
  const [dimensions, setDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return loading ? (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <CircularProgress />
    </Box>
  ) : (
    <Box sx={{ height: dimensions.height, width: dimensions.width }}>
      <PDFViewer width={'100%'} height={'100%'} style={{ border: 'none' }}>
        {child}
      </PDFViewer>
    </Box>
  );
};

export default WhatsAppPrint;
