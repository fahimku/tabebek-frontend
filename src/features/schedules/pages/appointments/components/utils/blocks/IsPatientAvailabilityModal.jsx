import React from 'react';
import { Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useDispatch } from 'react-redux';
import { handlePatientApptAvailability } from '../../../config/AppointmentSlice';
import { useSelector } from 'react-redux';

const IsPatientAvailabilityModal = ({ open, close }) => {
  const dispatch = useDispatch();
  const { patientApptAvailableObj } = useSelector((state) => state.AppointmentSlice);
  return (
    <>
      <MuiDialog close={close} open={open} title="" size="xs">
        <Grid container spacing={2} component="form" marginTop noValidate>
          <Grid item xs={12}>
            <Typography align="center">
              {t(
                `This patient have appointment with practitioner: '${patientApptAvailableObj?.staff_information?.name}' and time: '${patientApptAvailableObj?.start_time}'.`
              )}
            </Typography>
          </Grid>
          <Grid item xs={12} textAlign="center">
            <MuiSubmitBtn
              text="Okay"
              variant="contained"
              type="button"
              width="5rem"
              textSize="1rem"
              onClick={() => {
                dispatch(handlePatientApptAvailability());
                close();
              }}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default IsPatientAvailabilityModal;
