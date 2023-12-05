import { Tab, Tabs } from '@mui/material';
import { Box } from '@mui/system';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { TabPanel, a11yProps } from 'src/components/ui/TabPanel';
import AddUpdateConsentForm from './AddUpdateConsentForm';
import AssignServices from './assign-services/AssignServices';

const AddConsentMain = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { singleConsentData } = useSelector((state) => state.ConsentFormsSlice);

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/forms/consent-forms" />
          {id ? t('Update Form') : t('Add Form')}
        </HeadTitle>
      </TitleWrapper>

      <Box sx={{ width: '100%' }}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
            <Tab label={t('Detail')} {...a11yProps(0)} />
            <Tab disabled={!id || !singleConsentData} label={t('Assign Services')} {...a11yProps(1)} />
          </Tabs>
        </Box>

        <TabPanel value={value} index={0}>
          <Box sx={boxWrapper}>
            <AddUpdateConsentForm setMove={setValue} />
          </Box>
        </TabPanel>
        <TabPanel value={value} index={1}>
          <Box sx={boxWrapper}>
            <AssignServices />
          </Box>
        </TabPanel>
      </Box>
    </>
  );
};

export default AddConsentMain;
