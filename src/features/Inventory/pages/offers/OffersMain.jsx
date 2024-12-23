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
import { handlePackageSingleServices } from './config/OffersSlice';
import ActiveOffers from './active-offers-table';
import ArchivedPackages from './archived-offers-table';
import OptionsDropdown from './components/OptionsDropdown';
import ExpireOffers from './expire-offers-table';

const OffersMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { offersList } = useSelector((state) => state.OffersSlice);

  const [value, setValue] = useState(0);
  const [isImportArchivedPackages, setIsImportArchivedPackages] = useState(false);
  const [isImportActivePackages, setIsImportActivePackages] = useState(false);
  const [isImportExpirePackages, setIsImportExpirePackages] = useState(false);
  const handleChange = (_, newValue) => {
    if (offersList.success) {
      setValue(newValue);
    }
  };

  const handleNewOffer = () => {
    dispatch(
      handlePackageSingleServices({
        check: 'reset',
      })
    );
    navigate('/services/offers/create');
  };

  const tabs = [
    {
      Tab: <Tab label={`${t('active')} (${offersList?.active_package || 0})`} value={0} />,
      TabPanel: <ActiveOffers {...{ setIsImportActivePackages, isImportActivePackages }} />,
    },
    {
      Tab: <Tab label={`${t('archived')} (${offersList?.archived_package || 0})`} value={1} />,
      TabPanel: <ArchivedPackages {...{ setIsImportArchivedPackages, isImportArchivedPackages }} />,
    },
    {
      Tab: <Tab label={`${t('expired')} (${offersList?.expire_package || 0})`} value={2} />,
      TabPanel: <ExpireOffers {...{ isImportExpirePackages, setIsImportExpirePackages }} />,
    },
  ];

  return (
    <>
      <TitleWrapper>
        <GoBack to="/services" />
        <HeadTitle>{t('offers')}</HeadTitle>
        <MuiSubmitBtn
          text={t('new')}
          type="button"
          width="5rem"
          height="2rem"
          textSize="16px"
          startIcon={<AddIcon />}
          onClick={() => handleNewOffer()}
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
        <Tabs value={value} onChange={handleChange} aria-label="orders_tabs">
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

export default OffersMain;
