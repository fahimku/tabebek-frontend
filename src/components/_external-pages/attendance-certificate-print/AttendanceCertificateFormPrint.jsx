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
                padding: 4,
                borderRadius: 2,
                maxWidth: '1000px',
                margin: '5rem auto',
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
                    paddingLeft: '10px',
                    paddingRight: '10px',
                    paddingTop: '5px',
                    paddingBottom: '5px',
                    backgroundColor: '#dcdcdc',
                    fontSize: '13px',
                  },
                  '.pData': {
                    display: 'flex',
                    justifyContent: 'start',
                    alignItems: 'center',
                    paddingLeft: '10px',
                    paddingRight: '10px',
                    paddingTop: '5px',
                    paddingBottom: '5px',
                    backgroundColor: '#f3f3f3',
                    fontSize: '13px',
                    '.startText': {
                      width: '30%',
                    },
                    '.centerText': {
                      width: '30%',
                      textAlign: 'center',
                    },
                  },
                }}
              >
                <Box className="pTitle">
                  <h5>Patient Information</h5>
                </Box>
                <Box className="pData">
                  <p className="startText">Patient’s Full Name:</p>
                  <p className="centerText">{pName}</p>
                </Box>
                <Box className="pData">
                  <p className="startText">MRN:</p>
                  <p className="centerText">{patientInfo?.patient_mrn || ''}</p>
                </Box>
                <Box className="pData">
                  <p className="startText">ID Number:</p>
                  <p className="centerText">{patientInfo?.iqama_id_no || ''}</p>
                </Box>
                <Box className="pData">
                  <p className="startText">Nationality:</p>
                  <p className="centerText">{patientInfo?.country_information?.name || ''}</p>
                </Box>
              </Box>
              <DynamicForm content={attendanceData?.content?.sections || []} />
              <Typography variant="h6" fontWeight="bold" mt={2}>
                Note:
                <Typography variant="span" fontWeight="normal" fontSize={14} color="red">
                  {` This notice is proof of a visit to the center only and is not considered a sick leave report`}
                </Typography>
              </Typography>
            </Box>
          )}
        </Box>
      </Dialog>
    </>
  );
};

export default AttendanceCertificateFormPrint;
