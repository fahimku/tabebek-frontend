import React, { useEffect, useRef } from 'react';
import { JLTable } from './journal-ledger-table';
import { Box, Grid } from '@mui/material';
import { boxWrapper, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { GetJournalLedger } from './config/JournalLedgerApi';
import { useSelector } from 'react-redux';

const GeneralLedgerMain = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { journalLedgerList } = useSelector((state) => state.JournalLedgerSlice);
  console.log({ journalLedgerList });

  const fetchList = () => {
    const body = {
      start_date: '',
      end_date: '',
      patient_id: '',
      account_id: '',
      transaction_number: '',
      party_type: '',
      party_id: '',
      business_unit_id: '',
      status: '',
    };
    dispatch(GetJournalLedger(body));
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);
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
          <Grid item xs={12}>
            <JLTable tableData={journalLedgerList} />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default GeneralLedgerMain;
