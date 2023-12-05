import { useRef } from 'react';
import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getToday } from 'src/constants/helper';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import DropDown from 'src/components/ui/DropDown';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { ExportAgingSummary, GetAgingSummary, GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useCallback } from 'react';
import AgingTable from './AgingTable';

const AgingReport = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: null,
      date: getToday(),
      intervalDay: 30,
      throughPastDue: 90,
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { agingSummaryList, reportBUList } = useSelector((state) => state.ReportsSlice);
  // console.log(agingSummaryList);

  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);
  const [titles, setTitles] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const body = {
    business_unit_id: watch('branch')?.id || reportBUList[0]?.id,
    start_point: 0,
    limit: rowsPerPage,
    date_filter: null,
  };

  const agingCalc = () => {
    const value1 = Number(watch('intervalDay'));
    const value2 = Number(watch('throughPastDue'));

    let arr = [];
    let newValue = value1;
    let titleArr = ['MRN', 'Customer/Patient Name'];
    let today = new Date(new Date().setDate(new Date(watch('date')).getDate() + 1));
    let firstDate;
    let priorDate;

    for (let i = 1; i <= value2 + 1; i += value1) {
      firstDate = new Date(new Date().setDate(today.getDate() - i));
      priorDate = new Date(new Date().setDate(today.getDate() - newValue));
      if (i > value2) {
        titleArr?.push(`>${value2}`);
        arr.push({
          title: `>${value2}`,
          start_date: '01/01/1970',
          end_date: firstDate.toLocaleDateString(),
        });
      } else {
        titleArr?.push(`${i}-${newValue}`);
        arr.push({
          title: `${i}-${newValue}`,
          start_date: priorDate.toLocaleDateString(),
          end_date: firstDate.toLocaleDateString(),
        });
      }
      newValue += value1;
    }
    titleArr?.push('Total');
    setTitles(titleArr);
    return arr;
  };

  const fetchList = () => {
    setLoading(true);
    if (userData?.id && reportBUList?.length === 0) {
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          const arr = agingCalc();
          body.business_unit_id = data[0]?.id;
          body.date_filter = arr;
          dispatch(GetAgingSummary(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                setLoading(false);
              }
            });
        });
    } else {
      const arr = agingCalc();
      body.date_filter = arr;
      dispatch(GetAgingSummary(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setLoading(false);
          }
        });
    }
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const hanldeFilters = () => {
    body.start_point = 0;
    body.limit = rowsPerPage;
    const value1 = Number(watch('intervalDay'));
    const value2 = Number(watch('throughPastDue'));

    if (value2 > value1) {
      const arr = agingCalc();

      body.date_filter = arr;
      dispatch(GetAgingSummary(body));
    } else {
      toast.warn('Interval should be Less than past due days');
    }
  };

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    // fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    // fetchList();
    setRowsPerPage(newPerPage);
  }, []);

  const downloadExcel = () => {
    const arr = agingCalc();
    body.date_filter = arr;
    dispatch(ExportAgingSummary(body));
  };

  const filters = (
    <Grid container spacing={2} marginTop component="form" noValidate>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="branch"
          label={t('branch')}
          disableClearable={true}
          list={reportBUList}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={2}>
        <MuiDatePicker
          name="date"
          label={t('date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={2}>
        <MuiTextField
          name="intervalDay"
          label={t('interval(days)')}
          type="number"
          required={false}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={2}>
        <MuiTextField
          name="throughPastDue"
          label={t('Through(days past due)')}
          type="number"
          required={false}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={2}>
        <MuiSubmitBtn text={t('filter')} type="button" onClick={() => hanldeFilters(data)} />
      </Grid>
    </Grid>
  );
  console.log(titles)

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/reports" />
          Aging Summary
        </HeadTitle>
        <Wrapper>
          <IconButton onClick={(event) => setShow(event.currentTarget)}>
            <MoreIcon />
          </IconButton>
          <DropDown ddlist={[]} control={show} setcontrol={setShow}>
            <MenuItem>export as pdf</MenuItem>
            <MenuItem onClick={() => downloadExcel()}>export as excel</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>
      <Box sx={invoiceWrapper}>
        <AgingTable
          tableData={agingSummaryList?.data}
          filters={filters}
          titles={titles}
          loading={loading}
          totalRows={agingSummaryList?.data?.length}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
          fetchList={fetchList}
        />
      </Box>
    </>
  );
};

export default AgingReport;

export const invoiceWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  padding: '13px',
  backgroundColor: '#fff',
  marginTop: '24px',
};
