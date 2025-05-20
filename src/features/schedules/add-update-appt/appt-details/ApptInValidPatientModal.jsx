import React from 'react';
import { Grid, List, ListItem } from '@mui/material';
import { t } from 'i18next';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useSelector } from 'react-redux';

const ApptInValidPatientModal = ({ open, close, emptyPatientId }) => {
  const { patientRequiredFieldsSett } = useSelector((state) => state.BusinessUnitProfileSlice);
  return (
    <>
      <MuiDialog open={open} title={t('please_complete_patient_file_first')} size="xs">
        <Grid container>
          <Grid item xs={12}>
            <List
              sx={{
                '& .MuiListItem-root': {
                  paddingTop: '0',
                  paddingLeft: '0',
                  paddingRight: '0',
                  color: 'red',
                  fontWeight: 'bold',
                },
              }}
            >
              <ListItem>- {t('patient_id_iqama')}</ListItem>
              <ListItem>- {t('country_name')}</ListItem>
              <ListItem>- {t('phone_number')}</ListItem>
            </List>
          </Grid>
          <Grid
            item
            xs={12}
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <MuiSubmitBtn
              text="go to patient file"
              height="30px"
              width="10rem"
              onClick={() => {
                window.open(`/patient/update/${emptyPatientId}`, '_blank');
                close();
              }}
            />
            <MuiSubmitBtn text="cancel" height="30px" width="" onClick={() => close()} />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default ApptInValidPatientModal;
