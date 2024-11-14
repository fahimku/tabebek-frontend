import { Box, Button, Typography, Slide, IconButton, Dialog } from '@mui/material';
import React from 'react';
import DynamicForm from './TestForm';
import AttTemplateHeader from './AttTemplateHeader';

import CloseIcon from '@mui/icons-material/Close';
import html2pdf from 'html2pdf.js';

const AttendanceCertificateFormPrint = ({ attendanceData, open, setOpen }) => {
  console.log('attendanceData', attendanceData);
  const patientInfo = attendanceData?.patient_information;

  const pName = `${patientInfo?.first_name || ''} ${patientInfo?.middle_name || ''} ${patientInfo?.family_name || ''}`;
  const Transition = React.forwardRef((props, ref) => <Slide direction="up" ref={ref} {...props} />);
  const handleClose = () => setOpen(false);

  const exportPDF = () => {
    const element = document.getElementById('pdf-content');
    const options = {
      margin: 0.2,
      filename: 'Attendance_Form.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2.5, useCORS: true },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
    };

    html2pdf().from(element).set(options).save();
  };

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
          {!attendanceData ? (
            'Loading...'
          ) : (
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
              <AttTemplateHeader
                title={attendanceData?.template_information?.name || ''}
                buImg={attendanceData?.business_unit_information?.image || ''}
              />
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
                      textAlign: 'left',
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
                  <Typography className="centerText" component="p">
                    {pName}
                  </Typography>
                  {/* <Typography className="rightText" component="p">
                    اسم المريض الكامل
                  </Typography> */}
                </Box>
                <Box className="pData">
                  <Typography className="leftText" component="p">
                    MRN:
                  </Typography>
                  <Typography className="centerText" component="p">
                    {patientInfo?.patient_mrn || ''}
                  </Typography>
                  {/* <Typography className="rightText" component="p">
                    رقم السجل الطبي
                  </Typography> */}
                </Box>
                <Box className="pData">
                  <Typography className="leftText" component="p">
                    ID Number:
                  </Typography>
                  <Typography className="centerText" component="p">
                    {patientInfo?.iqama_id_no || ''}
                  </Typography>
                  {/* <Typography className="rightText" component="p">
                    رقم الهوية
                  </Typography> */}
                </Box>
                <Box className="pData">
                  <Typography className="leftText" component="p">
                    Nationality:
                  </Typography>
                  <Typography className="centerText" component="p">
                    {patientInfo?.country_information?.name || ''}
                  </Typography>
                  {/* <Typography className="rightText" component="p">
                    الجنسية
                  </Typography> */}
                </Box>
              </Box>

              <DynamicForm content={attendanceData?.content?.sections || []} />
            </Box>
          )}
        </Box>
      </Dialog>
    </>
  );
};

export default AttendanceCertificateFormPrint;
