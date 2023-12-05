import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import { handlePatientTreatmentForm } from '../../config/PatientSlice';
import { InvoiceToolbar } from './treatmentnote-print';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import TreatmentNoteInvoicePDF from './treatmentnote-print/treatmentInvoicePDF';

const PatientTreatmentCard = ({ singleNote, setValue }) => {
  const dispatch = useDispatch();

  const handleEdit = () => {
    dispatch(
      handlePatientTreatmentForm({
        type: 'edit',
        singleObj: singleNote,
        id: singleNote?.id,
      })
    );

    setValue('search_template', singleNote?.template_note_id);
    setValue('select_apt', singleNote?.appointment_id);
  };

  const handleOpen = () => {};

  const subHeaderValue = `Apt No.${singleNote?.appointment_informaion?.appointment_id}, ${singleNote?.appointment_informaion?.appointment_date}, ${singleNote?.appointment_informaion?.start_time}`;

  const actionBox = (
    <Box className="actnBox">
      <InvoiceToolbar handleOpen={handleOpen}>
        <TreatmentNoteInvoicePDF invoice={singleNote} />
      </InvoiceToolbar>
      {singleNote?.clinic_note_status !== 'Save' && (
        <IconButton onClick={() => handleEdit()} mb={0}>
          <BorderColorIcon />
        </IconButton>
      )}
    </Box>
  );

  return (
    <>
      <Card sx={tnCardStyle}>
        <CardHeader
          className="tnCardHeader"
          action={actionBox}
          title={singleNote?.template_informaion?.name}
          subheader={subHeaderValue || ''}
        />
        <CardContent>
          {singleNote?.content?.sections?.slice(0, 1)?.map((item) => {
            return (
              <>
                <Typography variant="body2" className="secName">
                  {item?.sectionTitle}
                </Typography>

                {item?.questionsContent?.slice(0, 3)?.map((questItem, index) => {
                  return (
                    <>
                      <Typography variant="body2" className="qqName">
                        {questItem?.questionTitle}
                      </Typography>
                      <Typography sx={{ fontSize: 14 }} color="text.primary" gutterBottom key={index + 4}>
                        {questItem?.questionAns || ''}
                      </Typography>
                    </>
                  );
                })}
              </>
            );
          })}
        </CardContent>
      </Card>
    </>
  );
};
export default PatientTreatmentCard;

const tnCardStyle = {
  maxWidth: '420px',
  m: '1rem auto',

  '.tnCardHeader': {
    paddingTop: '10px',
    paddingLeft: '10px',
    paddingBottom: '5px',
    background: '#FCF0C7',
    color: '#5B5951',
    '& .MuiCardHeader-title': {
      fontSize: '1.1rem',
    },
    '& .MuiCardHeader-subheader': {
      fontSize: '.8rem',
    },
  },

  '.actnBox': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  '.secName': {
    fontSize: '1rem',
    fontWeight: 'bold',
  },
  '.qqName': {
    fontSize: '1rem',
    fontWeight: 'bold',
    color: '#2591B0',
  },
};
