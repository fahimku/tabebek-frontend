import React, { useState } from 'react';
import { Box, Grid, Tab, Tabs } from '@mui/material';
import { t } from 'i18next';
import AddIcon from '@mui/icons-material/Add';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import ApptFormsModal from './appt-forms-modal';
import { tabBox } from 'src/services/shared/sharedStyle';
import ApptAttendanceForms from './appt-attendance-forms';
import ApptConsentForms from './appt-consent-forms';
import { TabPanel } from 'src/components/ui/TabPanel';
import { useSelector } from 'react-redux';
import ApptTemplateForms from './appt-template-forms';
import FormRefreshBtn from './FormRefreshBtn';

const ApptForms = () => {
  const { selectedAttendanceForm, selectedConsentForm } = useSelector((state) => state.ApptFormsSlice);
  const [isShow, setShow] = useState(false);
  const [value, setValue] = useState(0);
  const [tempType, setTempType] = useState('');

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const handleAddApptForm = () => {
    if (value === 0) handleAttForm();
    else if (value === 1) handleConsentForm();
  };

  const handleAttForm = () => {
    setTempType('For Attendance');
    setShow(true);
  };

  const handleConsentForm = () => {
    setTempType('For Consent');
    setShow(true);
  };

  // var isAtt = value === 0 && selectedAttendanceForm?.length > 0;
  // var isConsent = value === 1 && selectedConsentForm?.length > 0;

  return (
    <>
      <Grid container spacing={2} marginBottom={2} marginTop={0}>
        <Grid item xs={12} md={3.3}>
          {/* <Box sx={tabBox}>
            <Tabs value={value} onChange={handleChange} aria-label="forms">
              <Tab label="Attendances" value={0} />
              <Tab label="Consents" value={1} />
            </Tabs>
          </Box> */}
        </Grid>
        <Grid item xs={12} md={8.7} display="flex" justifyContent="flex-end" alignItems="end">
          <FormRefreshBtn />
          <MuiSubmitBtn
            text={t('add_item')}
            variant="contained"
            // disabled={isAtt || isConsent}
            type="button"
            height="2.3rem"
            startIcon={<AddIcon />}
            onClick={() => handleAddApptForm()}
          />
        </Grid>
        <Grid item xs={12}>
          {/* <TabPanel value={value} index={0}> */}
            {/* <ApptAttendanceForms /> */}
            <ApptTemplateForms />
          {/* </TabPanel> */}
        </Grid>
        {/* <Grid item xs={12}>
          <TabPanel value={value} index={1}>
            <ApptConsentForms />
          </TabPanel>
        </Grid> */}
      </Grid>

      {isShow && <ApptFormsModal open={isShow} close={() => setShow(false)} tempType={tempType} />}
    </>
  );
};

export default ApptForms;
