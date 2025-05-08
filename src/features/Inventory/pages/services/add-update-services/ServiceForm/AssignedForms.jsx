import React, { useState } from 'react';
import { Grid,} from '@mui/material';
import { t } from 'i18next';
import AddIcon from '@mui/icons-material/Add';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import ServiceApptFormsModal from './service-appt-forms-modal';
import ServiceApptTemplateForms from './service-appt-template-forms';
import FormRefreshBtn from './FormRefreshBtn';

const AssignedForms = ({type}) => {
  const [isShow, setShow] = useState(false);
  const [tempType, setTempType] = useState('');

  const handleAddApptForm = () => {
    setShow(true);
  };

  return (
    <>
      <Grid container spacing={2} marginBottom={2} marginTop={0}>
        <Grid item xs={12} md={3.3}>
        </Grid>
        <Grid item xs={12} md={8.7} display="flex" justifyContent="flex-end" alignItems="end">
          <FormRefreshBtn type={type} />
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
            <ServiceApptTemplateForms type={type} />
        </Grid>
      </Grid>

      {isShow && 
      <ServiceApptFormsModal open={isShow} close={() => setShow(false)} tempType={tempType} type={type} />
      }
    </>
  );
};

export default AssignedForms;

