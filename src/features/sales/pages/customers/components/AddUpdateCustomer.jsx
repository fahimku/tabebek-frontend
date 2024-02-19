import { Grid, MenuItem, Tab, Tabs, Box } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import MuiCheckBox from '../../../../../components/form/MuiCheckBox';
import MuiSelect from '../../../../../components/form/MuiSelect';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../components/form/MuiTextField';
import GeneralDocuments from '../../../../../components/ui/GeneralDocuments';
import GoBack from '../../../../../components/ui/GoBack';
import { RandomGeneratedCode } from '../../../../../services/shared/SharedApi';
import { country_list } from '../../../../../services/shared/SharedObjects';
import { HeadTitle, TitleWrapper, boxWrapper } from '../../../../../services/shared/sharedStyle';
import { AddCustomer, GetPTs, UpdateCustomer, ViewCustomer } from '../config/CustomerApi';

import { TabPanel } from 'src/components/ui/TabPanel';

import UserDetails from './UserDetails';
import UserAccountSettings from './UserAccountSettings';

const AddUpdateCustomer = () => {
  const [value, setValue] = useState(0);

  const tabs = [
    {
      Tab: <Tab label="User Details" value={0} />,
      TabPanel: <UserDetails />,
    },
    {
      Tab: <Tab label="Account Settings" value={1} />,
      TabPanel: <UserAccountSettings />,
    },
  ];

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/customers" />
            {t('profile')}
          </HeadTitle>
        </TitleWrapper>
      </Grid>

      <Box sx={boxWrapper}>
        <Box
          sx={{
            '& .MuiTab-root': {
              textTransform: 'capitalize',
            },
            pb: 2,
          }}
        >
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
            {tabs.length > 0 && tabs.map((v) => v.Tab)}
          </Tabs>
        </Box>

        {tabs.length > 0 &&
          tabs.map((v, i) => (
            <TabPanel value={value} index={i}>
              {v.TabPanel}
            </TabPanel>
          ))}
      </Box>
    </>
  );
};

export default AddUpdateCustomer;
