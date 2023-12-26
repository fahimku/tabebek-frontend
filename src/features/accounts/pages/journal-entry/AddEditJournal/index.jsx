import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import { IconButton } from '@mui/material';
import { NavigateNext, NavigateBefore } from '@mui/icons-material';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import AddEditJournal from './AddEditJournal';

const JournalEntryTabs = ({ isAdd }) => {
  const [value, setValue] = useState(0);
  const { editJournalData } = useSelector((s) => s.JournalSlice);
  const navigate = useNavigate();

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const handlePage = (id) => {
    navigate(`/accounts/journal-entry/${id}`);
  };
  const contentArr = [
    { label: 'Details', component: <AddEditJournal isAdd={isAdd} /> },
    { label: 'Dashboard', component: <>Coming Soon</> },
  ];
  return (
    <Box sx={boxWrapper}>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tabs value={value} onChange={handleChange}>
          {contentArr.map((itm, index) => (
            <Tab key={index} label={itm.label} />
          ))}
        </Tabs>
        {!isAdd && (
          <Box sx={{ marginLeft: 'auto' }}>
            <IconButton variant={'outlined'} disabled={editJournalData?.previous_id === null ? true : false}>
              {' '}
              <NavigateBefore onClick={() => handlePage(editJournalData?.previous_id)} sx={{ cursor: 'pointer' }} />
            </IconButton>
            Page
            <IconButton variant={'outlined'} disabled={editJournalData?.next_id === null ? true : false}>
              {' '}
              <NavigateNext onClick={() => handlePage(editJournalData?.next_id)} sx={{ cursor: 'pointer' }} />
            </IconButton>
          </Box>
        )}
      </Box>

      {contentArr.map((itm, index) => (
        <TabPanel key={index} value={value} index={index}>
          {itm.component}
        </TabPanel>
      ))}
    </Box>
  );
};

const TabPanel = ({ value, index, children }) => (
  <Typography component="div" hidden={value !== index}>
    {value === index && <Box p={3}>{children}</Box>}
  </Typography>
);

export default JournalEntryTabs;
