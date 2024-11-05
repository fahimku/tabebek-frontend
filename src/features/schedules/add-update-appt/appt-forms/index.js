import React, { useState } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import AddIcon from '@mui/icons-material/Add';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import ApptFormsModal from './appt-forms-modal';
import ApptSelectedForms from './ApptSelectedForms';

const ApptForms = () => {
  const [isShow, setShow] = useState(false);
  const handleAddApptForm = () => {
    setShow(true);
  };
  return (
    <>
      <Grid container spacing={2} marginBottom={2} marginTop={0}>
        <Grid item xs={12} display="flex" justifyContent="flex-end" alignItems="end">
          <MuiSubmitBtn
            text={t('add_item')}
            variant="contained"
            type="button"
            height="2.3rem"
            startIcon={<AddIcon />}
            onClick={() => handleAddApptForm()}
          />
        </Grid>
        <Grid item xs={12}>
          <ApptSelectedForms />
        </Grid>
      </Grid>

      {isShow && <ApptFormsModal open={isShow} close={() => setShow(false)} />}
    </>
  );
};

export default ApptForms;
