import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import UserInfo from './UserInfo';
import ClinicalRole from './ClinicalRole';
import UserIncentives from './UserIncentives';
import Roster from './Roster';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { useParams } from 'react-router-dom';
import { TabPanel } from 'src/components/ui/TabPanel';
import { SetRoleShowForm, handleClinicalRole } from '../config/UsersSlice';
import GeneralDocuments from 'src/components/ui/GeneralDocuments';
import ActivityLogs from './ActivityLogs';
import UpdateSettingsUser from './QuickSettings';

const AddUpdateNewUser = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { isClone, singleUserData } = useSelector((state) => state.UsersSlice);
  const { user_information, user_clinical_role, user_quick_settings, user_roster, user_incentives } =
    roleHasPermissionList;

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
    if (newValue === 1) {
      dispatch(
        handleClinicalRole({
          check: 'reset',
        })
      );
      dispatch(SetRoleShowForm(false));
    }
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/users" />
          {id ? t('Update User') : t('Add User')}
        </HeadTitle>
      </TitleWrapper>
      <Box
        sx={{
          borderBottom: 1,
          borderColor: 'divider',
          '& .MuiTab-root': {
            textTransform: 'capitalize',
          },
        }}
      >
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          {(user_information?.add || user_information?.edit) && <Tab label={t('user_info')} value={0} />}

          {(user_clinical_role?.add || user_clinical_role?.edit) && (
            <Tab disabled={!singleUserData?.id} label={t('clinical_role')} value={1} />
          )}

          {(user_quick_settings?.add || user_quick_settings?.edit) && (
            <Tab disabled={!singleUserData?.id} label={t('quick_settings')} value={2} />
          )}

          {(user_roster?.add || user_roster?.edit) && (
            <Tab disabled={!singleUserData?.id} label={t('roster')} value={3} />
          )}

          {(user_incentives?.add || user_incentives?.edit) && (
            <Tab disabled={!singleUserData?.id} label={t('incentives')} value={4} />
          )}

          {(user_incentives?.add || user_incentives?.edit) && (
            <Tab disabled={!singleUserData?.id} label={t('documents')} value={5} />
          )}
          {(user_incentives?.add || user_incentives?.edit) && (
            <Tab disabled={!singleUserData?.id} label={t('Activity Logs')} value={6} />
          )}
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <Box sx={boxWrapper}>
          <UserInfo newtStep={setValue} />
        </Box>
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Box sx={boxWrapper}>
          <ClinicalRole />
        </Box>
      </TabPanel>
      <TabPanel value={value} index={2}>
        <Box sx={boxWrapper}>
          <UpdateSettingsUser />
        </Box>
      </TabPanel>
      <TabPanel value={value} index={3}>
        <Box sx={boxWrapper}>
          <Roster />
        </Box>
      </TabPanel>
      <TabPanel value={value} index={4}>
        <Box sx={boxWrapper}>
          <UserIncentives />
        </Box>
      </TabPanel>
      <TabPanel value={value} index={5}>
        <Box sx={boxWrapper}>
          <GeneralDocuments type="user_document" idFromCom={isClone || id || singleUserData?.id} />
        </Box>
      </TabPanel>
      <TabPanel value={value} index={6}>
        <Box sx={boxWrapper}>
          <ActivityLogs />
        </Box>
      </TabPanel>
    </>
  );
};

export default AddUpdateNewUser;

{
  /* <Box sx={businessUnitTabs}>
        {(user_information?.add || user_information?.edit) && (
          <Button variant={value === 1 ? 'contained' : 'outlined'} sx={TabsBtns} onClick={() => setValue(1)}>
            {t('user_info')}
          </Button>
        )}
        {(user_clinical_role?.add || user_clinical_role?.edit) && (
          <Button
            variant={value === 2 ? 'contained' : 'outlined'}
            disabled={singleUserData?.id ? false : true}
            sx={TabsBtns}
            onClick={() => setValue(2)}
          >
            {t('clinical_role')}
          </Button>
        )}
        {(user_quick_settings?.add || user_quick_settings?.edit) && (
          <Button
            variant={value === 3 ? 'contained' : 'outlined'}
            disabled={singleUserData?.id ? false : true}
            sx={TabsBtns}
            onClick={() => setValue(3)}
          >
            {t('quick_settings')}
          </Button>
        )}
        {(user_roster?.add || user_roster?.edit) && (
          <Button
            variant={value === 4 ? 'contained' : 'outlined'}
            disabled={singleUserData?.id ? false : true}
            sx={TabsBtns}
            onClick={() => setValue(4)}
          >
            {t('roster')}
          </Button>
        )}
        {(user_incentives?.add || user_incentives?.edit) && (
          <Button
            variant={value === 5 ? 'contained' : 'outlined'}
            disabled={singleUserData?.id ? false : true}
            sx={TabsBtns}
            onClick={() => setValue(5)}
          >
            {t('incentives')}
          </Button>
        )}
      </Box>

      {value === 1 && <UserInfo newtStep={setValue} />}
      {value === 2 && <ClinicalRole />}
      {value === 3 && <QuickSettings />}
      {value === 4 && <Roster />}
      {value === 5 && <UserIncentives />} */
}
