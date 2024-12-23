import React, { useRef, useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { HeadTitle, tabBox, TitleWrapper } from '../../../../services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import GoBack from 'src/components/ui/GoBack';
import { handlePackageSingleServices } from './config/PackagesSlice';
import ActivePackages from './active-packages-table';
import ArchivedPackages from './archived-packages-table';
import OptionsDropdown from './components/OptionsDropdown';
import ExpirePackages from './expire-packages-table';

const PackagesMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { packagesList } = useSelector((state) => state.PackagesSlice);

  const [value, setValue] = useState(0);
  const [isImportArchivedPackages, setIsImportArchivedPackages] = useState(false);
  const [isImportActivePackages, setIsImportActivePackages] = useState(false);
  const [isImportExpirePackages, setIsImportExpirePackages] = useState(false);
  const handleChange = (_, newValue) => {
    if (packagesList.success) {
      setValue(newValue);
    }
  };

  const handleNewPackage = () => {
    dispatch(
      handlePackageSingleServices({
        check: 'reset',
      })
    );
    navigate('/services/packages/list/create');
  };

  const tabs = [
    {
      Tab: <Tab label={`${t('active')} (${packagesList?.active_package || 0})`} value={0} />,
      TabPanel: <ActivePackages {...{ setIsImportActivePackages, isImportActivePackages }} />,
    },
    {
      Tab: <Tab label={`${t('archived')} (${packagesList?.archived_package || 0})`} value={1} />,
      TabPanel: <ArchivedPackages {...{ setIsImportArchivedPackages, isImportArchivedPackages }} />,
    },
    {
      Tab: <Tab label={`${t('expired')} (${packagesList?.expire_package || 0})`} value={2} />,
      TabPanel: <ExpirePackages {...{ isImportExpirePackages, setIsImportExpirePackages }} />,
    },
  ];

  return (
    <>
      <TitleWrapper>
        <GoBack to="/services" />
        <HeadTitle>{t('packages')}</HeadTitle>
        <MuiSubmitBtn
          text={t('new')}
          type="button"
          width="5rem"
          height="2rem"
          textSize="16px"
          startIcon={<AddIcon />}
          onClick={() => handleNewPackage()}
        />
        <OptionsDropdown
          flag={value === 0 ? isImportActivePackages : value === 1 ? isImportArchivedPackages : isImportExpirePackages}
          setFlag={
            value === 0
              ? setIsImportActivePackages
              : value === 1
                ? setIsImportArchivedPackages
                : setIsImportExpirePackages
          }
        />
      </TitleWrapper>
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="packages_tabs">
          {tabs?.map((v) => v.Tab)}
        </Tabs>
      </Box>
      {tabs?.map((v, i) => (
        <TabPanel value={value} index={i}>
          {v.TabPanel}
        </TabPanel>
      ))}
    </>
  );
};

export default PackagesMain;
