import PropTypes from 'prop-types';
import { Icon } from '@iconify/react';
import { useEffect, useState, useRef } from 'react';
import closeFill from '@iconify/icons-eva/close-fill';
// import { PDFViewer } from '@react-pdf/renderer';
import PreviewIcon from '@mui/icons-material/Preview';
import { Box, Tooltip, IconButton, DialogActions, Stack } from '@material-ui/core';
import DialogAnimate from 'src/components/ui/DialogAnimate';
import PrintIcon from '@mui/icons-material/Print';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import { useReactToPrint } from "react-to-print";

// ----------------------------------------------------------------------

export default function InvoiceNewToolbar({ handleOpen, children, documentTitle, isOpen, onPrintOpen }) {
  const [openPDF, setOpenPDF] = useState(isOpen ? true :  false);
  const printRef = useRef();
  const [isReadyToPrint, setIsReadyToPrint] = useState(false);

  useEffect(() => {
      if (isReadyToPrint) {
        handlePrint();
      }
    }, [isReadyToPrint]);
  
  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    documentTitle: documentTitle || "",
    pageStyle: `
          @page {
            margin-top: 0; /* Removes the default header margin */
            margin-bottom: 20mm; /* Keeps space for the footer */
            margin-left: 20mm; /* Optional: Adjust as needed */
            margin-right: 20mm; /* Optional: Adjust as needed */
          }
          body {
            margin: 0; /* Ensure body has no margin */
            -webkit-print-color-adjust: exact; /* Preserve colors in print */
          }
        `,
    onAfterPrint: () => {
      // Reset isReadyToPrint to false after the print dialog is closed
      setIsReadyToPrint(false);
    },
  });

  const handleOpenPreview = (e) => {
    e.preventDefault();
    handleOpen();
    setOpenPDF(true);
  };

  const handleClosePreview = () => {
    setOpenPDF(false);
    if(isOpen) {
      onPrintOpen()
    }
    
  };

  return (
    <>
      {!isOpen && <Stack direction="row" justifyContent="center" spacing={1.5}>
        <IconButton
          onClick={handleOpenPreview}
          sx={{
            ':hover': {
              color: (t) => t.palette.primary.main,
            },
          }}
        >
          <LocalPrintshopTwoToneIcon />
        </IconButton>
      </Stack>
      }

      <DialogAnimate fullScreen open={openPDF}>
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <DialogActions
            sx={{
              zIndex: 9,
              padding: '12px !important',
              boxShadow: '0 0 2px 0 rgba(145, 158, 171, 0.24), 0 16px 32px -4px rgba(145, 158, 171, 0.24)',
            }}
          >
            
            <Tooltip title="Print">
              <IconButton 
                // color="inherit" 
                sx={{
                  fontSize: "14px",
                  fontWeight: "bold",
                  width: "100px",
                  borderRadius: "0px",
                  
                  ':hover': {
                    color: (t) => t.palette.primary.main,
                  },
                }}
                onClick={handlePrint}
              >
                <LocalPrintshopTwoToneIcon sx={{ marginRight: "3px" }}/> Print
              </IconButton>
            </Tooltip>
            <Tooltip title="Close">
              <IconButton color="inherit" onClick={handleClosePreview}>
                <Icon icon={closeFill} />
              </IconButton>
            </Tooltip>
          </DialogActions>
          <Box ref={printRef}>
            {/* <PDFViewer width="100%" height="100%" style={{ border: 'none' }}> */}
              {children}
            {/* </PDFViewer> */}
          </Box>
        </Box>
      </DialogAnimate>
    </>
  );
}
