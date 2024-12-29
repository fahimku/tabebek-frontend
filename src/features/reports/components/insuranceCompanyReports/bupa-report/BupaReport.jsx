import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { ExportInsuranceSummary, GetReportBUApi, GetBupaSummary } from 'src/features/reports/config/ReportsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getToday, getDateFormate } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
import BupaRptTable from './BupaRptTable';
import { reportTableWrapper } from '../tawuniya-report/TawuniyaReport';
import InsuranceTableFooter from '../InsuranceTableFooter';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import * as XLSX from "xlsx";
const BupaReport = () => {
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
  const { bupaSummaryList, reportBUList } = useSelector((state) => state.ReportsSlice);

  const [show, setShow] = useState(false);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
    business_unit_id: watch('business_unit_id')?.id || null,
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
  };

  const fetchList = () => {
    setLoading(true);
    body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));
    dispatch(GetBupaSummary(body))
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
            start_date: getDateFormate(getToday()),
            end_date: getDateFormate(getToday()),
          };
          dispatch(GetBupaSummary(body))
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
    // const body = {
    //   business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
    //   start_date: getDateFormate(watch('start_date')),
    //   end_date: getDateFormate(watch('end_date')),
    //   type: 'Bupa',
    // };
    // dispatch(ExportInsuranceSummary(body));
    const workSheet = XLSX.utils.json_to_sheet(bupaSummaryList?.data)
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, workSheet, "Table Data");

    // Export the workbook to an Excel file
    XLSX.writeFile(workbook, "TableData.xlsx");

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
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          disableClearable={true}
          list={reportBUList}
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
          onChange={newValue => setValue("start_date", newValue)}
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
          label={t('End Date')}
          minDate={watch('start_date')}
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
            Bupa insurance Summary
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
        <BupaRptTable
          tableData={bupaSummaryList?.data}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
          fetchList={fetchList}
        />
        <InsuranceTableFooter calcInfo={bupaSummaryList?.calculation_Info} />
      </Box>
    </>
  );
};

export default BupaReport;
