import React, { useEffect, useRef } from 'react';
import TreatmentCard from './clinical-forms/TreatmentCard';
import { Grid } from '@mui/material';
import ClinicalTreatmentForm from './clinical-forms/ClinicalTreatmentForm';
import { useDispatch, useSelector } from 'react-redux';
import { GetTreatmentNotes } from 'src/features/clinical/config/ClinicalApi';
import { useLocation } from 'react-router-dom';

export default function TreatmentForms({ setValue, watch, control, reset }) {
  const dispatch = useDispatch();
  const dataFetchRef = useRef(false);
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { treatmentNotesList } = useSelector((state) => state.ClinicalSlice);
  // console.log(treatmentNotesList);

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    dispatch(GetTreatmentNotes(aptId));
  }, []);

  return (
    <>
      <Grid container spacing={2} marginTop>
        <Grid item xs={12} md={7} xl={6}>
          <ClinicalTreatmentForm watch={watch} control={control} reset={reset} />
        </Grid>
        <Grid
          item
          xs={12}
          md={5}
          xl={4}
          sx={{
            height: '75vh',
            overflow: 'scroll',
            marginBottom: '1rem',
          }}
        >
          
          {treatmentNotesList?.map((item, index) => {
            return <TreatmentCard singleNote={item} setValue={setValue} key={`${item?.id}_${index}`} />;
          })}
        </Grid>
      </Grid>
    </>
  );
}
