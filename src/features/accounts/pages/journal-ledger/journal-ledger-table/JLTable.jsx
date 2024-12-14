import React, { useState } from 'react';
import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import { useNavigate } from 'react-router-dom';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import JLTableTreeView from './JLTableTreeView';
import ChartOfAccountsTable from '../../chart-of-account/components/ChartOfAccountsTable';

const JLTable = () => {
  const navigate = useNavigate();

  const [triggerDownload, setTriggerDownload] = useState(false);

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <GoBack to="/accounts" />
              <HeadTitle>{t('Journal Ledger')}</HeadTitle>
            </TitleWrapper>
          </Grid>
          <ChartOfAccountsTable triggerDownload={triggerDownload} setTriggerDownload={setTriggerDownload} />
        </Grid>
      </Box>
    </>
  );
};

export default JLTable;
