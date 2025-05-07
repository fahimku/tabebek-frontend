import PropTypes from 'prop-types';
import { Icon } from '@iconify/react';
import { useState } from 'react';
import closeFill from '@iconify/icons-eva/close-fill';
import { PDFViewer } from '@react-pdf/renderer';
import PreviewIcon from '@mui/icons-material/Preview';
import { Box, Tooltip, IconButton, DialogActions, Stack , ListItemText, Button} from '@material-ui/core';
import DialogAnimate from 'src/components/ui/DialogAnimate';
import PrintIcon from '@mui/icons-material/Print';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import { t } from 'i18next';

// ----------------------------------------------------------------------

export default function TemplateInvoiceToolbar({ handleOpen, children, handlePrint }) {
  const [openPDF, setOpenPDF] = useState(false);

  const handleOpenPreview = (e) => {
    e.preventDefault();
    handleOpen();
    setOpenPDF(true);
  };

  const handleClosePreview = () => {
    setOpenPDF(false);
  };

  return (
    <>
      <Stack direction="row" justifyContent="center" spacing={1.5}>
        <IconButton
          onClick={handleOpenPreview}
          sx={{
            ':hover': {
              color: (t) => t.palette.primary.main,
            },
          }}
        >
          <LocalPrintshopTwoToneIcon />
          <ListItemText sx={{ marginLeft : "5px" }} primary={t('Print')} />
        </IconButton>
        
      </Stack>

      <DialogAnimate fullScreen open={openPDF}>
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <DialogActions
            sx={{
              zIndex: 9,
              padding: '12px !important',
              boxShadow: '0 0 2px 0 rgba(145, 158, 171, 0.24), 0 16px 32px -4px rgba(145, 158, 171, 0.24)',
            }}
          >
            <Button
              variant="outlined"
              // color="secondary"
              onClick={handlePrint}
              // style={{ marginTop: "20px" }}
            >
              <LocalPrintshopTwoToneIcon style={{ marginRight: "5px" }}/>Print
            </Button>
            <Tooltip title="Close">
              <IconButton color="inherit" onClick={handleClosePreview}>
                <Icon icon={closeFill} />
              </IconButton>
            </Tooltip>
          </DialogActions>
          <Box>
            {/* <PDFViewer width="100%" height="100%" style={{ border: 'none' }}> */}
              {children}
            {/* </PDFViewer> */}
          </Box>
        </Box>
      </DialogAnimate>
    </>
  );
}
