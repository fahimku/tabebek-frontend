import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { ExportInsuranceSummary, GetReportBUApi, GetTawniyaSummary } from 'src/features/reports/config/ReportsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getToday, getDateFormate } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
import TawuniyaRptTable from './TawuniyaRptTable';
import InsuranceTableFooter from '../InsuranceTableFooter';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const TawuniyaReport = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: null,
      start_point: 0,
      limit: 10,
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { tawniyaSummaryList, reportBUList } = useSelector((state) => state.ReportsSlice);
  // console.log(reportBUList);
  console.log(tawniyaSummaryList);
  const [show, setShow] = useState(false);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    start_point: 0,
    limit: 10,
    business_unit_id: watch('business_unit_id')?.id || null,
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
  };

  const fetchList = () => {
    setLoading(true);
    body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));
    dispatch(GetTawniyaSummary(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (userData?.id) {
      setLoading(true);
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('business_unit_id', data[0]);
          const body = {
            business_unit_id: data[0]?.id,
            start_point: 0,
            limit: 10,
            start_date: getDateFormate(watch('start_date')),
            end_date: getDateFormate(watch('end_date')),
          };
          dispatch(GetTawniyaSummary(body))
            .unwrap()
            .then(({ data }) => {
              setTotalRows(data?.total_rows);
              setLoading(false);
            });
        });
    }
  }, []);

  const handleFilters = (data) => {
    body.business_unit_id = data?.business_unit_id?.id || reportBUList[0]?.id;
    body.start_date = getDateFormate(data?.start_date);
    body.end_date = getDateFormate(data?.end_date);
    fetchList();
  };

  const handlePageChange = (page) => {
    body.start_point = page - 1;
    if (reportBUList?.length !== 0) fetchList();
  };

  const handlePerRowsChange = (newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    if (reportBUList?.length !== 0) fetchList();
    setRowsPerPage(newPerPage);
  };

  const downloadExcel = () => {
    const body = {
      business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
      start_date: getDateFormate(watch('start_date')),
      end_date: getDateFormate(watch('end_date')),
      type: 'Tawuniya',
    };
    dispatch(ExportInsuranceSummary(body));
  };

  const filters = (
    <Grid
      container
      spacing={2}
      component="form"
      marginTop
      marginBottom={2}
      noValidate
      onSubmit={handleSubmit((data) => handleFilters(data))}
    >
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Branch')}
          disableClearable={true}
          list={reportBUList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        {/* <MuiDatePicker
          name="start_date"
          label={t('start_date')}
          maxDate={watch('end_date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        /> */}
        <CustomDatePicker
          name="start_date"
          label={t('start_date')}
          maxDate={watch('end_date')}
          selected={watch("start_date")}
          onChange={newValue => setValue("start_date",newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        {/* <MuiDatePicker
          name="end_date"
          label={t('End Date')}
          minDate={watch('start_date')}
          inputFormat="dd-MM-yyyy" 
          control={control}
          rules={{
            required: false,
          }}
        /> */}
        <CustomDatePicker
          name="end_date"
          label={t('end_date')}
          minDate={watch('start_point')}
          selected={watch("end_date")}
          onChange={newValue => setValue("end_date", newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={2}>
        <MuiSubmitBtn text={t('filter')} />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Tawuniya insurance Summary
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreIcon />
            </IconButton>
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem>Export as pdf</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>Export as excel</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        {filters}
        <TawuniyaRptTable
          tableData={tawniyaSummaryList?.data}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
          fetchList={fetchList}
        />
        <InsuranceTableFooter calcInfo={tawniyaSummaryList?.calculation_Info} />
      </Box>
    </>
  );
};

export default TawuniyaReport;

export const reportTableWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  padding: '13px',
  backgroundColor: '#fff',
};
