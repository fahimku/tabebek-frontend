import React from 'react';
import { Box, Typography, Button, Dialog, AppBar, Toolbar, IconButton, Slide,Divider } from '@mui/material';
import AttTemplateHeader from '../attendance-certificate/AttTemplateHeader';
import DynamicFields from './DynamicFields';
import html2pdf from 'html2pdf.js';
import CloseIcon from '@mui/icons-material/Close';
import ViewDynamicFields from './ViewDynamicFields';

const TemplateSignatureFormPrint = ({ open, setOpen, row }) => {
  console.log(row,"row");
  
  const { content, template_information, patient_information, business_unit_information } = row;

  const Transition = React.forwardRef((props, ref) => <Slide direction="up" ref={ref} {...props} />);

  const patientInfo = patient_information;

  const pName = `${patientInfo?.first_name || ''} ${patientInfo?.middle_name || ''} ${patientInfo?.family_name || ''}`;

  const exportPDF = () => {
    const element = document.getElementById('pdf-content');
    const options = {
      margin: 0.2,
      filename: 'Template_Form.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2.5, useCORS: true },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
    };

    html2pdf().from(element).set(options).save();
  };

  const handleClose = () => setOpen(false);
  return (
    <>
      <Dialog fullScreen open={open} onClose={handleClose} TransitionComponent={Transition}>
        <IconButton sx={{ position: 'absolute', right: '10px', top: '10px' }} color="error" onClick={handleClose}>
          <CloseIcon />
        </IconButton>

        <Button
          variant="contained"
          color="primary"
          data-html2canvas-ignore
          onClick={exportPDF}
          sx={{
            marginY: '1rem',
            display: 'block',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          Download PDF
        </Button>
        <Box width={'100%'} display="flex" justifyContent={'center'}>
          <Box
            id="pdf-content"
            sx={{
              backgroundColor: '#fff',
              paddingX: 4,
              paddingY: 2,
              borderRadius: 2,
              maxWidth: '1000px',
              boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
            }}
          >
           <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Typography variant="h4" fontWeight="bold">
                {template_information?.name}
              </Typography>
              {business_unit_information?.image && <img src={business_unit_information?.image} width="10%" alt="logoname" />}
            </Box>
            <Divider sx={{ marginY: 2 }} />
            <Box
              sx={{
                marginTop: '1rem',
                backgroundColor: '#f3f3f3',
                '.pTitle': {
                  padding: '5px 10px',
                  backgroundColor: '#dcdcdc',
                  fontSize: '13px',
                },
                '.pData': {
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '5px 10px',
                  fontSize: '13px',
                  '.leftText': {
                    width: { xs: '25%', md: '20%' },
                    textAlign: 'left',
                  },
                  '.centerText': {
                    width: { xs: '50%', md: '40%' },
                    textAlign: 'center',
                  },
                  '.rightText': {
                    width: { xs: '25%', md: '20%' },
                    textAlign: 'right',
                    direction: 'rtl', // Ensures Arabic text flows correctly
                  },
                },
              }}
            >
              <Box className="pTitle">
                <Typography variant="h6" fontWeight="bold">
                  Patient Information
                </Typography>
              </Box>
              <Box className="pData">
                <Typography className="leftText" component="p">
                  Patient’s Full Name:
                </Typography>
                <Typography className="rightText" component="p">
                  {pName}
                </Typography>
                
              </Box>
              <Box className="pData">
                <Typography className="leftText" component="p">
                  MRN:
                </Typography>
                <Typography className="rightText" component="p">
                  {patientInfo?.patient_mrn || ''}
                </Typography>
                
              </Box>
              <Box className="pData">
                <Typography className="leftText" component="p">
                  ID Number:
                </Typography>
                <Typography className="rightText" component="p">
                  {patientInfo?.iqama_id_no || ''}
                </Typography>
               
              </Box>
              <Box className="pData">
                <Typography className="leftText" component="p">
                  Nationality:
                </Typography>
                <Typography className="rightText" component="p">
                  {patientInfo?.country_information?.name || ''}
                </Typography>
                
              </Box>
            </Box>

            {/* <DynamicFields content={content?.sections || []} /> */}
            <ViewDynamicFields
              // setIsSubmitted={setIsSubmitted}
              // templateData={templateData}
              content={content}
            />
          </Box>
        </Box>
      </Dialog>
    </>
  );
};

export default TemplateSignatureFormPrint;
