import { Box, Tab, Tabs } from '@mui/material';
import React, { useState } from 'react';
import { TabPanel, a11yProps } from 'src/components/ui/TabPanel';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
// import { handleTreatmentNoteObj } from './config/TreatmentNotesTemplatesSlice';
import { useDispatch } from 'react-redux';
// import ArchiveTempNoteList from './archive-temp-notes-list';
// import ActiveTempNoteList from './active-temp-notes-list';

const TreatmentNotesMyTemplatesMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const handleNewTemplate = () => {
    dispatch(
      handleTreatmentNoteObj({
        type: 'empty_obj',
      })
    );
    navigate('/forms/Add-treatement-note');
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/forms" />
          {t('My Templates')}
        </HeadTitle>
        {/* <MuiSubmitBtn
          text={t('new')}
          type="button"
          width="5rem"
          height="2rem"
          textSize="16px"
          startIcon={<AddIcon />}
          onClick={() => handleNewTemplate()}
        /> */}
      </TitleWrapper>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="Templates">
          <Tab label={t('active_templates')} {...a11yProps(0)} />
          <Tab label={t('archived_templates')} {...a11yProps(1)} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        {/* <ActiveTempNoteList /> */}
      </TabPanel>
      <TabPanel value={value} index={1}>
        {/* <ArchiveTempNoteList /> */}
      </TabPanel>
    </>
  );
};

export default TreatmentNotesMyTemplatesMain;
