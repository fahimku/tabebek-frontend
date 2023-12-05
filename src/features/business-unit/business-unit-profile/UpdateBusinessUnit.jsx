import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import BusinessUnitProfile from './components/BusinessUnitProfile';
import GeneralSettings from './components/GeneralSettings';
import Classifications from './components/Classifications';
import Speciality from './components/Speciality';
import Calender from './components/Calender';
import SocialMediaLinks from './components/SocialMediaLinks';
import CompanyIntegrations from './components/CompanyIntegrations';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { useEffect } from 'react';
import { GetTaxApplied } from '../../comapny-profile/config/CompanyProfileApi';
import BUIncentives from './components/BUIncentives';
import { TabPanel } from 'src/components/ui/TabPanel';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';

const UpdateBusinessUnit = () => {
  const dispatch = useDispatch();
  const { singleBusinessUnitData } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const {
    business_unit_porfile,
    business_unit_general_settings,
    business_unit_classification,
    business_unit_speciality,
    business_unit_calendar,
    business_unit_integration,
    business_unit_social_media,
  } = roleHasPermissionList;
  // console.log(singleBusinessUnitData)

  const [value, setValue] = useState(0);

  useEffect(() => {
    dispatch(
      GetTaxApplied({
        start_point: 0,
        limit: 100,
      })
    );
  }, []);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/business-unit" />
          {t('profile')}
        </HeadTitle>
      </TitleWrapper>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          {business_unit_porfile?.edit && <Tab label={`${t('profile')}`} value={0} />}
          {business_unit_general_settings?.edit && (
            <Tab disabled={!singleBusinessUnitData?.id} label={`${t('gen_settings')}`} value={1} />
          )}
          {business_unit_classification?.edit && (
            <Tab disabled={!singleBusinessUnitData?.id} label={`${t('classifications')}`} value={2} />
          )}
          {business_unit_speciality?.edit && (
            <Tab disabled={!singleBusinessUnitData?.id} label={`${t('speciality')}`} value={3} />
          )}
          {business_unit_calendar?.edit && (
            <Tab disabled={!singleBusinessUnitData?.id} label={`${t('calendar')}`} value={4} />
          )}
          {business_unit_integration?.edit && (
            <Tab disabled={!singleBusinessUnitData?.id} label={`${t('integrations')}`} value={5} />
          )}
          {business_unit_social_media?.edit && (
            <Tab disabled={!singleBusinessUnitData?.id} label={`${t('social_media')}`} value={6} />
          )}
          {business_unit_calendar?.edit && (
            <Tab disabled={!singleBusinessUnitData?.id} label={`${t('incentives')}`} value={7} />
          )}
        </Tabs>
      </Box>
      <Box marginTop={2}>
        <TabPanel value={value} index={0}>
          <Box sx={boxWrapper}>
            <BusinessUnitProfile setvalue={setValue} />
          </Box>
        </TabPanel>
        <TabPanel value={value} index={1}>
          <Box sx={boxWrapper}>
            <GeneralSettings />
          </Box>
        </TabPanel>
        <TabPanel value={value} index={2}>
          <Box sx={boxWrapper}>
            <Classifications />
          </Box>
        </TabPanel>
        <TabPanel value={value} index={3}>
          <Box sx={boxWrapper}>
            <Speciality />
          </Box>
        </TabPanel>
        <TabPanel value={value} index={4}>
          <Box sx={boxWrapper}>
            <Calender />
          </Box>
        </TabPanel>
        <TabPanel value={value} index={5}>
          <Box sx={boxWrapper}>
            <CompanyIntegrations />
          </Box>
        </TabPanel>
        <TabPanel value={value} index={6}>
          <Box sx={boxWrapper}>
            <SocialMediaLinks />
          </Box>
        </TabPanel>
        <TabPanel value={value} index={7}>
          <Box sx={boxWrapper}>
            <BUIncentives />
          </Box>
        </TabPanel>
      </Box>
      {/* <Box sx={businessUnitTabs}>
        {business_unit_porfile?.edit && (
          <Button variant={value === 1 ? 'contained' : 'outlined'} sx={tobTabs} onClick={() => setValue(1)}>
            {t('profile')}
          </Button>
        )}
        {business_unit_general_settings?.edit && (
          <Button
            variant={value === 2 ? 'contained' : 'outlined'}
            sx={tobTabs}
            disabled={singleBusinessUnitData?.id ? false : true}
            onClick={() => setValue(2)}
          >
            {t('gen_settings')}
          </Button>
        )}
        {business_unit_classification?.edit && (
          <Button
            variant={value === 3 ? 'contained' : 'outlined'}
            sx={tobTabs}
            disabled={singleBusinessUnitData?.id ? false : true}
            onClick={() => setValue(3)}
          >
            {t('classifications')}
          </Button>
        )}
        {business_unit_speciality?.edit && (
          <Button
            variant={value === 4 ? 'contained' : 'outlined'}
            sx={tobTabs}
            disabled={singleBusinessUnitData?.id ? false : true}
            onClick={() => setValue(4)}
          >
            {t('speciality')}
          </Button>
        )}
        {business_unit_calendar?.edit && (
          <Button
            variant={value === 5 ? 'contained' : 'outlined'}
            sx={tobTabs}
            disabled={singleBusinessUnitData?.id ? false : true}
            onClick={() => setValue(5)}
          >
            {t('calendar')}
          </Button>
        )}
        {business_unit_integration?.edit && (
          <Button
            variant={value === 6 ? 'contained' : 'outlined'}
            sx={tobTabs}
            disabled={singleBusinessUnitData?.id ? false : true}
            onClick={() => setValue(6)}
          >
            {t('integrations')}
          </Button>
        )}
        {business_unit_social_media?.edit && (
          <Button
            variant={value === 7 ? 'contained' : 'outlined'}
            sx={tobTabs}
            disabled={singleBusinessUnitData?.id ? false : true}
            onClick={() => setValue(7)}
          >
            {t('social_media')}
          </Button>
        )}
        {business_unit_calendar?.edit && (
          <Button
            variant={value === 8 ? 'contained' : 'outlined'}
            sx={tobTabs}
            disabled={singleBusinessUnitData?.id ? false : true}
            onClick={() => setValue(8)}
          >
            {t('incentives')}
          </Button>
        )}
      </Box>

      {value === 1 && <BusinessUnitProfile setvalue={setValue} />}
      {value === 2 && <GeneralSettings />}
      {value === 3 && <Classifications />}
      {value === 4 && <Speciality />}
      {value === 5 && <Calender />}
      {value === 6 && <CompanyIntegrations />}
      {value === 7 && <SocialMediaLinks />}
      {value === 8 && <BUIncentives />} */}
    </>
  );
};

export default UpdateBusinessUnit;
