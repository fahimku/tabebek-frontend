import React, { useState } from 'react';
import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useNavigate } from 'react-router-dom';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import DropDown from 'src/components/ui/DropDown';
import AddIcon from '@mui/icons-material/Add';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import ChartOfAccountsTable from './components/ChartOfAccountsTable';
import AddUpdateChartOfAccount from './components/AddUpdateChartOfAccount';
import GoBack from 'src/components/ui/GoBack';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const ChartOfAccount = () => {
  const navigate = useNavigate();

  const [menu1, setMenu1] = useState(null);
  const [show, setShow] = useState(false);
  const [triggerDownload, setTriggerDownload] = useState(false);

  // Function to trigger download in the child component
  const handleDownload = () => {
    setTriggerDownload(true); 
  };

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <GoBack to="/accounts" />

              <HeadTitle>{t('Chart Of Account')}</HeadTitle>
              <Wrapper>
                <MuiSubmitBtn
                  text="new"
                  type="button"
                  width="5rem"
                  height="2rem"
                  textSize="16px"
                  startIcon={<AddIcon />}
                  onClick={() => setShow(true)}
                />
                <IconButton onClick={(e) => setMenu1(e.currentTarget)}>
                  <MoreVertIcon />
                </IconButton>
              </Wrapper>
            </TitleWrapper>
          </Grid>
          <ChartOfAccountsTable triggerDownload={triggerDownload} setTriggerDownload={setTriggerDownload}/>
        </Grid>
      </Box>
      {show && <AddUpdateChartOfAccount open={show} close={() => setShow(false)} mode="Add" item={null} />}

      <DropDown ddWidth="6rem" control={menu1} setcontrol={setMenu1}>
        <MenuItem onClick={() => navigate('/accounts/accounts-levels')}>Levels</MenuItem>
        <MenuItem onClick={() => navigate('/accounts/accounts-category')}>Types</MenuItem>
        <MenuItem onClick={() => navigate('/accounts/accounts-settings')}>Settings</MenuItem>
        <MenuItem onClick={handleDownload}>Export as excel</MenuItem>
      </DropDown>
    </>
  );
};

export default ChartOfAccount;
