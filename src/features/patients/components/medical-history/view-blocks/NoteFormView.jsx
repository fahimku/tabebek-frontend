import React, { useEffect, useRef, useState } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { handleSoapNote } from 'src/features/clinical/config/ClinicalSlice';
import { GetViewClinicalAppointmentNotes } from 'src/features/clinical/config/ClinicalApi';

const NoteFormView = ({ apptId }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();

  const [data, setData] = useState(null);

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;

    dispatch(GetViewClinicalAppointmentNotes(apptId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setData(data?.data);
        }
      });
  }, []);

  const handleChange = (newValue, name) => {
    setIsDraft(true);
    dispatch(
      handleSoapNote({
        newValue,
        name,
      })
    );
  };

  return (
    <Grid container spacing={2} marginTop={2}>
      <Grid item xs={12}>
        <MuiTextField
          name="note"
          label={t('Note')}
          multiline={true}
          rows={7}
          disabled={true}
          inputValue={(data && data.length > 0 && data[0]?.title) || ''}
          changehandler={(newValue) => {
            handleChange(newValue, 'plan_soap');
          }}
        />
      </Grid>
    </Grid>
  );
};

export default NoteFormView;
