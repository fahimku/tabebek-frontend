import React, { useState, useEffect, useRef } from 'react';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { useNavigate } from 'react-router-dom';
import { Box, Grid, MenuItem } from '@mui/material';
import JournalDataTable from './journalEntry/components/JournalDataTable';
import { useDispatch, useSelector } from 'react-redux';
import { GetAllJournals } from './config/JournalApi';
import { useCallback } from 'react';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { useForm } from 'react-hook-form';
import MuiTextField from 'src/components/form/MuiTextField';
import { debounceFunc, getDateFormate } from 'src/constants/helper';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
function JournalMain() {
  const ref = useRef();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [selectedRows, setSelectedRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const draft_numberRef = useRef();
  const entry_numberRef = useRef();
  let body = {
    draft_number: watch('draft_number'),
    entry_number: watch('entry_number'),
    business_unit_id: watch('business_unit_id'),
    entry_status: watch('entry_status'),
    start_date: null,
    end_date: null,
    start_point: 0,
    limit: rowsPerPage,
  };

  const fetchList = () => {
    setLoading(true);
    body.draft_number = watch('draft_number') || null;
    body.entry_number = watch('entry_number') || null;
    body.business_unit_id = watch('business_unit_id')?.id || null;
    body.entry_status = watch('entry_status') || null;
    body.start_date = watch('start_date') ? getDateFormate(watch('start_date')) : null;
    body.end_date = watch('end_date') ? getDateFormate(watch('end_date')) : null;
    dispatch(GetAllJournals(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };
  const handleBillType = (newValue) => {
    body.entry_status = newValue;
    fetchList();
  };
  const handleEndDate = (newValue) => {
    body.end_date = getDateFormate(newValue);
    fetchList();
  };
  const BuHandleChange = (newValue) => {
    body.business_unit_id = newValue?.id;
    fetchList();
  };

  const handleDraftChange = useCallback(
    debounceFunc((newValue) => {
      draft_numberRef.current = newValue;
      body.draft_number = draft_numberRef.current;
      return fetchList();
    }, 1000),
    []
  );
  // useEffect(() => {
  //   if (ref.current) return;
  //   ref.current = true;
  //   dispatch(GetAllJournals(body));
  // }, []);

  useEffect(() => {
    if (ref.current) return;
    ref.current = true;
    fetchList();
  }, []);

  useEffect(() => {
    console.log(selectedRows);
  }, [selectedRows]);

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    dispatch(GetAllJournals(body));
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    dispatch(GetAllJournals(body));
    setRowsPerPage(newPerPage);
  }, []);

  const handlePerformaNo = useCallback(
    debounceFunc((newValue) => {
      entry_numberRef.current = newValue;
      body.entry_number = entry_numberRef.current;
      return fetchList();
    }, 1000),
    []
  );

  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t('Journal Entry')}</HeadTitle>
        <Wrapper>
          <MuiSubmitBtn variant="contained" text={t('Create Journal')} onClick={() => navigate('journal-add')} />
        </Wrapper>
      </TitleWrapper>
      <Grid container spacing={2} marginTop marginBottom component="form" noValidate> 
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiDatePicker
            name="start_date"
            label={t('start_date')}
            maxDate={watch('end_date')}
            handleChange={(newValue) => handleStartDate(newValue)}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiDatePicker
            name="end_date"
            label={t('End Date')}
            minDate={watch('start_date')}
            handleChange={(newValue) => handleEndDate(newValue)}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiTextField
            name="entry_number"
            label={t('Entry Number')}
            changehandler={(newValue) => handlePerformaNo(newValue)}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiTextField
            innerRef={ref}
            name="draft_number"
            label={t('Draft No.')}
            required={false}
            changehandler={(newValue) => handleDraftChange(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiAutoComplete
            name="business_unit_id"
            // placeholder={t('Business Unit')}
            label={t('Business Unit')}
            control={control}
            list={logedinBusinessunitList}
            getOptionLabel={(option) => option.name || ''}
            changehandler={(newValue) => BuHandleChange(newValue)}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiSelect
            name="entry_status"
            label="Entry Status"
            changeHandler={(newValue) => handleBillType(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          >
            <MenuItem value="">All</MenuItem>
            {StatusList.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </MuiSelect>
        </Grid>
      </Grid>
      <Box sx={boxWrapper}>
        <JournalDataTable
          totalRows={totalRows}
          setRowsPerPage={setRowsPerPage}
          handlePageChange={handlePageChange}
          handlePerRowsChange={handlePerRowsChange}
        />
      </Box>
    </>
  );
}

export default JournalMain;
const StatusList = ['Draft', 'Approved'];
