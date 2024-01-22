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

const PackagesMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { packagesList } = useSelector((state) => state.PackagesSlice);

  const [value, setValue] = useState(0);
  const [isImportArchivedPackages, setIsImportArchivedPackages] = useState(false);
  const [isImportActivePackages, setIsImportActivePackages] = useState(false);

  // useEffect(() => {
  //   if (fetchRef.current) return;
  //   fetchRef.current = true;
  //   dispatch(ServiceType());
  //   dispatch(BUServiceClassification());
  // }, []);

  const handleChange = (_, newValue) => {
    setValue(newValue);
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
      Tab: <Tab label={`${t('Active')} (${packagesList?.active_package || 0})`} value={0} />,
      TabPanel: <ActivePackages {...{ setIsImportActivePackages, isImportActivePackages }} />,
    },
    {
      Tab: <Tab label={`${t('Archived')} (${packagesList?.archived_package || 0})`} value={1} />,
      TabPanel: <ArchivedPackages {...{ setIsImportArchivedPackages, isImportArchivedPackages }} />,
    },
  ];

  return (
    <>
      <TitleWrapper>
        <GoBack to="/services" />
        <HeadTitle>{t('Packages')}</HeadTitle>
        <MuiSubmitBtn
          text="new"
          type="button"
          width="5rem"
          height="2rem"
          textSize="16px"
          startIcon={<AddIcon />}
          onClick={() => handleNewPackage()}
        />
        <OptionsDropdown
          flag={value === 0 ? isImportActivePackages : isImportArchivedPackages}
          setFlag={value === 0 ? setIsImportActivePackages : setIsImportArchivedPackages}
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
