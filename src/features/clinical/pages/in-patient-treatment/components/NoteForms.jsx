import React, { useEffect, useRef, useState } from 'react';
import { Button, Grid } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleChangeNote, handleClinicalReset, handleSoapNote } from 'src/features/clinical/config/ClinicalSlice';
import { GetClinicalAppointmentNotes, GetClinicalSoapNoteHistory } from 'src/features/clinical/config/ClinicalApi';
import MedicalHistorySkeleton from '../skeletons/MedicalHistorySkeleton';
// import { SpeechToText } from 'src/components/speech-to-text';

const NoteForms = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const {
    soapNoteObj,
    SingleAptClinicObj,
    clinic_comment: { title },
  } = useSelector((state) => state.ClinicalSlice);

  const [loading, setLoading] = useState(false);
  const [sectionType, setSectionType] = useState('');

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    // dispatch(handleClinicalReset());
    if (title) {
      return;
    }
    setLoading(true);
    dispatch(GetClinicalAppointmentNotes(aptId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
        }
      });
  }, []);

  const handleChange = (newValue, type) => {
    setIsDraft(true);
    dispatch(
      handleChangeNote({
        value: newValue,
        type,
      })
    );
  };

  const handleText = (text) => {
    handleChange(text, sectionType);
    // if (sectionType === 'title') {
    //   handleChange(`${soapNoteObj?.subjective_soap} ${text}`, sectionType);
    // }
  };

  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';
  const mainContent = (
    <Grid container spacing={2} marginTop={0}>
      {/* <Grid item xs={12} textAlign="right">
        <SpeechToText callBackValue={handleText} sectionType={sectionType} />

      </Grid> */}

      <Grid item xs={12}>
        {!1 && (
          <Button size="small" variant="outlined">
            {t('copy_previous')}
          </Button>
        )}
      </Grid>

      <Grid item xs={12}>
        <MuiTextField
          disabled={disabledStatus}
          name="title"
          label={t('Note')}
          multiline={true}
          rows={5}
          inputValue={title}
          changehandler={(newValue) => {
            handleChange(newValue, 'title');
          }}
          handleOnFocus={(e) => setSectionType('title')}
        />
      </Grid>
    </Grid>
  );

  return loading ? <MedicalHistorySkeleton /> : mainContent;
};

export default NoteForms;
