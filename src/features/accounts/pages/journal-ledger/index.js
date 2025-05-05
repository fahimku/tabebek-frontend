import React, { useEffect, useRef, useState } from 'react';
import { JLFilters, JLTable } from './journal-ledger-table';
import { Box, Grid } from '@mui/material';
import { boxWrapper, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { GetJournalLedger } from './config/JournalLedgerApi';
import { useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { handleFilters } from './config/JournalLedgeSlice';

const GeneralLedgerMain = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { journalLedgerList, jLFilters } = useSelector((state) => state.JournalLedgerSlice);
  // console.log({ journalLedgerList });

  const { control, watch, setValue, handleSubmit } = useForm({
    defaultValues: {
      start_date: null,
      end_date: null,
      patient_id: '',
      account_id: '',
      transaction_number: '',
      party_type: '',
      party_id: '',
      business_unit_id: null,
      status: '',
    },
  });

  const [isShow, setIsShow] = useState(true);

  // On component load
  useEffect(() => {
    if (jLFilters) {
      Object.keys(jLFilters).forEach((key) => {
        setValue(key, jLFilters[key]);
      });
    }
  }, [jLFilters]);

  const fetchList = (data) => {
    dispatch(handleFilters(data));
    const body = {
      start_date: data?.start_date ? moment(data?.start_date).format('DD-MM-YYYY') : '',
      end_date: data?.end_date ? moment(data?.end_date).format('DD-MM-YYYY') : '',
      patient_id: '',
      account_id: '',
      transaction_number: '',
      party_type: '',
      party_id: '',
      business_unit_id: data?.business_unit_id?.id ? [data?.business_unit_id?.id] : '',
      status: data?.status === 'All' ? '' : data?.status,
    };
    dispatch(GetJournalLedger(body));
  };

  const handleJLFilters = (data) => {
    fetchList(data);
  };

  const handleRefresh = () => {
    setIsShow(true);
    setLoading(true);
    fetchList(jLFilters);
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList(jLFilters);
  }, []);
  return (
    <>
      <TitleWrapper>
        <GoBack to="/accounts" />
        <HeadTitle>{t('Journal Ledger')}</HeadTitle>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          {isShow && (
            <Grid item xs={12}>
              <Grid
                container
                spacing={2}
                component="form"
                marginTop
                noValidate
                onSubmit={handleSubmit((data) => handleJLFilters(data))}
              >
                <JLFilters control={control} watch={watch} setValue={setValue} />
              </Grid>
            </Grid>
          )}
          <Grid item xs={12}>
            <JLTable tableData={journalLedgerList} />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default GeneralLedgerMain;
