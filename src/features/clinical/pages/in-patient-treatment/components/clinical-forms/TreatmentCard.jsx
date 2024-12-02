import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import { handleTreatmentNoteList } from 'src/features/clinical/config/ClinicalSlice';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import TreatmentNoteInvoicePDF from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print/treatmentInvoicePDF';
import { getDateFormate } from 'src/constants/helper';
import DeleteIcon from '@mui/icons-material/Delete';
import { useState } from 'react';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { DeleteTreatmentNote, viewAppointmentTemplateNote } from 'src/features/clinical/config/ClinicalApi';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { extractContent } from 'src/utils/formatString';

const TreatmentCard = ({ singleNote, handleEdit, disabledStatus, handleRefresh, singleNoteId }) => {
  const dispatch = useDispatch();

  const { userData } = useSelector((state) => state.AuthSlice);
  const isEditAssetForm =
    singleNote?.clinic_note_status === 'Finalize' && userData?.user_settings?.allow_edit_assesment_forms === 1;

  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  const [invoiceData, setInvoiceData] = useState(null);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteTreatmentNote(singleNote?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (singleNoteId) {
              handleRefresh();
            }
            dispatch(handleTreatmentNoteList({ type: 'delete', id: singleNote?.id }));
            setOpenDelete(false);
          }
        });
    }
  }, [isConfirm]);

  const handleOpen = () => {
    dispatch(viewAppointmentTemplateNote(singleNote?.id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setInvoiceData(data.data);
        }
      });
  };
  const cardSubheader =
    `Apt No.${singleNote?.appointment_number}, ${
      singleNote?.appointment_date ? getDateFormate(new Date(singleNote?.appointment_date)) : ''
    }, ${singleNote?.start_time}` || '';

  const actionBtns = (
    <Box className="btnWrapper">
      <InvoiceToolbar handleOpen={handleOpen}>
        <TreatmentNoteInvoicePDF invoice={invoiceData} printedName={userData?.name} />
      </InvoiceToolbar>
      {(isEditAssetForm || singleNote?.clinic_note_status !== 'Finalize') && (
        <IconButton onClick={() => handleEdit(singleNote)} mb={0}>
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

  const tnotecard = {
    // maxWidth: '420px',
    // width: disabledStatus ? '320px' : 'auto',
    // m: '1rem',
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

  return (
    <>
      <Card sx={{ ...tnotecard, height: '15.0625rem' }}>
        <CardHeader
          className="tnoteCardheader"
          action={actionBtns}
          title={singleNote?.template_informaion?.name}
          subheader={cardSubheader}
        />

        <CardContent>
          {singleNote?.content?.sections?.slice(0, 1)?.map((item) => {
            const isFound = item?.questionsContent?.some((element) => element?.questionAns);

            const showAns =
              item?.questionsContent &&
              item?.questionsContent.length &&
              item?.questionsContent.length > 0 &&
              item?.questionsContent[0]?.qType === 'Yes/No'
                ? (item?.questionsContent &&
                    item?.questionsContent.length &&
                    item?.questionsContent.length > 0 &&
                    item?.questionsContent[0]?.questionAns) ||
                  ''
                : item?.questionsContent[0]?.qType === 'Drop Down'
                  ? item?.questionsContent.length &&
                    item?.questionsContent.length > 0 &&
                    `${item?.questionsContent[0]?.questionAns.value} ${(item?.questionsContent[0]?.questionAns.subValue && ' - ' + item?.questionsContent[0]?.questionAns.subValue) || ''}`
                  : item?.questionsContent &&
                    item?.questionsContent.length &&
                    item?.questionsContent.length > 0 &&
                    item?.questionsContent[0]?.questionAns;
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

                <>
                  {item?.questionsContent &&
                    item?.questionsContent.length &&
                    item?.questionsContent.length > 0 &&
                    item?.questionsContent[0]?.questionAns && (
                      <Typography
                        key={
                          item?.questionsContent &&
                          item?.questionsContent.length &&
                          item?.questionsContent.length > 0 &&
                          item?.questionsContent[0]?.id
                        }
                        variant="body2"
                        sx={{
                          fontSize: '1rem',
                          fontWeight: 'bold',
                          color: '#2591B0',
                          width: '100%',
                          display: '-webkit-box',
                          WebkitBoxOrient: 'vertical',
                          WebkitLineClamp: '2',
                          overflow: 'hidden',
                        }}
                      >
                        {item?.questionsContent &&
                          item?.questionsContent.length &&
                          item?.questionsContent.length > 0 &&
                          item?.questionsContent[0]?.questionTitle}
                      </Typography>
                    )}
                  <Typography
                    sx={{
                      fontSize: 14,
                      width: '100%',
                      display: '-webkit-box',
                      WebkitBoxOrient: 'vertical',
                      WebkitLineClamp: '3',
                      overflow: 'hidden',
                    }}
                    color="text.primary"
                    component="p"
                    gutterBottom
                  >
                    {item?.questionsContent &&
                    item?.questionsContent.length > 0 &&
                    item?.questionsContent[0]?.qType === 'Long Text'
                      ? extractContent(showAns)
                      : showAns || ''}
                  </Typography>
                </>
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

{
  /* {item?.questionsContent?.slice(0, 3)?.map((questItem, index) => {
                  const showAns =
                    item?.questionsContent && item?.questionsContent.length && item?.questionsContent.length > 0 && item?.questionsContent[0]?.qType === 'Yes/No'
                      ? item?.questionsContent && item?.questionsContent.length && item?.questionsContent.length > 0 && item?.questionsContent[0]?.questionAns
                        ? 'Yes'
                        : 'No'
                      : item?.questionsContent && item?.questionsContent.length && item?.questionsContent.length > 0 && item?.questionsContent[0]?.questionAns;
                  return (
                   
                  );
                })} */
}
{
  /* {item?.questionsContent?.slice(0, 3)?.map((questItem, index) => {
                  const showAns =
                    questItem?.qType === 'Yes/No'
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
                        {questItem?.qType === 'Long Text' ? extractContent(showAns) : showAns || ''}
                      </Typography>
                    </>
                  );
                })} */
}
