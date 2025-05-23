import React from 'react';
import { Grid, List, ListItem } from '@mui/material';
import { t } from 'i18next';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

export const pGenSettingFunc = (reqFieldJson, pObj) => {
  const fieldConfig = reqFieldJson
    ? {
        country_id: { key: 'country_id', label: 'Nationality' },
        language: { key: 'language', label: 'Language' },
        first_name: { key: 'first_name', label: 'First Name' },
        middle_name: { key: 'middle_name', label: 'Middle Name' },
        family_name: { key: 'family_name', label: 'Family Name' },
        gender: { key: 'gender', label: 'Gender' },
        salutation: { key: 'salutation', label: 'Title (Salutation)' },
        date_of_birth: { key: 'date_of_birth', label: 'Date of Birth' },
        phone_number: { key: 'phone', label: 'Phone Number' },
        email: { key: 'email', label: 'Email' },
        marital_status: { key: 'marital_status', label: 'Marital Status' },
        location: { key: 'location', label: 'Location' },
        iqama_id_no: { key: 'iqama_id_no', label: 'ID (Iqama ID No)' },
        bill_type: { key: 'bill_type', label: 'Bill Type' },
      }
    : {
        first_name: { key: 'first_name', label: 'First Name' },
        iqama_id_no: { key: 'iqama_id_no', label: 'ID (Iqama ID No)' },
        bill_type: { key: 'bill_type', label: 'Bill Type' },
      };

  // Get required fields that are set to true
  const requiredFields = Object.entries(reqFieldJson)
    .filter(([_, isRequired]) => isRequired)
    .map(([fieldKey]) => fieldKey);
  // Check each required field's existence in row data
  const checks = requiredFields
    .map((fieldKey) => {
      const config = fieldConfig[fieldKey];
      if (!config) return null; // Skip undefined configurations

      const value = pObj[config.key];
      return {
        label: config.label,
        exists: !!value, // Convert to boolean
      };
    })
    .filter(Boolean);
  return checks;
};

const ApptInValidPatientModal = ({ open, close, emptyPatientId }) => {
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
              {emptyPatientId?.filterReqList?.map((item) => {
                return <ListItem>- {t(item)}</ListItem>;
              })}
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
                window.open(`/patient/update/${emptyPatientId?.pId}`, '_blank');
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
