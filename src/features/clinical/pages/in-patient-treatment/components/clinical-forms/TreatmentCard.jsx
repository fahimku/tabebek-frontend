import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import {
  handleTreatmentNote,
  handleTreatmentNoteList,
  handleTreatmentSelectedServicesAndPackages,
} from 'src/features/clinical/config/ClinicalSlice';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import TreatmentNoteInvoicePDF from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print/treatmentInvoicePDF';
import { getDateFormate } from 'src/constants/helper';
import DeleteIcon from '@mui/icons-material/Delete';
import { useState } from 'react';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import {
  DeleteTreatmentNote,
  getSingleAppointmentTemplateNote,
  viewAppointmentTemplateNote,
} from 'src/features/clinical/config/ClinicalApi';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const TreatmentCard = ({ singleNote, setSelectedTemplate, setLoading }) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];

  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [invoiceData, setInvoiceData] = useState(null);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteTreatmentNote(singleNote?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(handleTreatmentNoteList({ type: 'delete', id: singleNote?.id }));
            setOpenDelete(false);
          }
        });
    }
  }, [isConfirm]);

  const handleEdit = () => {
    // dispatch(getSingleAppointmentTemplateNote(aptId));
    dispatch(viewAppointmentTemplateNote(singleNote?.id))
      .unwrap()
      .then(({ data }) => {
        console.log('viewAppointmentTemplateNote', data);
        if (data.success) {
          setSelectedTemplate(null);
          setLoading(true);
          dispatch(
            handleTreatmentNote({
              type: 'edit',
              singleObj: data.data,
              id: data.data?.template_note_id,
            })
          );
          setTimeout(() => {
            setLoading(false);
          }, 1000);
        }
      });
  };

  const handleOpen = () => {
    dispatch(viewAppointmentTemplateNote(singleNote?.id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setInvoiceData(data.data);
          console.log('data.data', data.data);
        }
      });
  };

  const cardSubheader =
    `Apt No.${singleNote?.appointment_id}, ${
      singleNote?.appointment_date ? getDateFormate(new Date(singleNote?.appointment_date)) : ''
    }, ${singleNote?.start_time}` || '';

  const actionBtns = (
    <Box className="btnWrapper">
      <InvoiceToolbar handleOpen={handleOpen}>
        <TreatmentNoteInvoicePDF invoice={invoiceData} />
      </InvoiceToolbar>
      {singleNote?.clinic_note_status !== 'Finalize' && (
        <IconButton onClick={() => handleEdit()} mb={0}>
          <BorderColorIcon />
        </IconButton>
      )}
      {singleNote?.clinic_note_status !== 'Finalize' && (
        <IconButton onClick={() => setOpenDelete(true)} mb={0}>
          <DeleteIcon />
        </IconButton>
      )}
    </Box>
  );

  return (
    <>
      <Card sx={tnotecard}>
        <CardHeader
          className="tnoteCardheader"
          action={actionBtns}
          title={singleNote?.template_informaion?.name}
          subheader={cardSubheader}
        />

        <CardContent>
          {singleNote?.content?.sections?.slice(0, 1)?.map((item) => {
            const isFound = item?.questionsContent?.some((element) => element?.questionAns);
            return (
              <>
                {isFound && (
                  <Typography
                    key={item?.id}
                    variant="body2"
                    sx={{
                      fontSize: '1rem',
                      fontWeight: 'bold',
                    }}
                  >
                    {item?.sectionTitle}
                  </Typography>
                )}

                {item?.questionsContent?.slice(0, 3)?.map((questItem, index) => {
                  const showAns =
                    questItem?.qType === 'Yes/No (Boolean)'
                      ? questItem?.questionAns
                        ? 'Yes'
                        : 'No'
                      : questItem?.questionAns;
                  return (
                    <>
                      {questItem?.questionAns && (
                        <Typography
                          key={questItem?.id}
                          variant="body2"
                          sx={{
                            fontSize: '1rem',
                            fontWeight: 'bold',
                            color: '#2591B0',
                          }}
                        >
                          {questItem?.questionTitle}
                        </Typography>
                      )}
                      <Typography sx={{ fontSize: 14 }} color="text.primary" gutterBottom key={index + 4}>
                        {showAns}
                      </Typography>
                    </>
                  );
                })}
              </>
            );
          })}
        </CardContent>
      </Card>

      {openDelete && (
        <MuiModal open={openDelete} text1="No" text2="Yes" close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center" fontSize={18}>
            {t('delete_confirmation_msg')}
          </Typography>
        </MuiModal>
      )}
    </>
  );
};
export default TreatmentCard;

const tnotecard = {
  maxWidth: '420px',
  m: '1rem auto',
  '.tnoteCardheader': {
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
  '.btnWrapper': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
};
