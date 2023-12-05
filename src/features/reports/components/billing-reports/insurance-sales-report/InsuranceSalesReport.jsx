import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, MenuItem, TextField } from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { getDateFormate, getToday } from 'src/constants/helper';
import {
  ExportdailySaleSummary,
  GetDailySaleInsuranceSummary,
  GetReportBUApi,
  GetReportBUInsurance,
} from '../../../config/ReportsApi';
import DropDown from 'src/components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { useRef } from 'react';
import InsuranceSalesTableFooter from './InsuranceSalesTableFooter';
import InsuranceSalesRptTable from './InsuranceSalesRptTable';
import { handleSelectedInsurance } from 'src/features/reports/config/ReportsSlice';

const InsuranceSalesReport = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { handleSubmit, control, watch } = useForm({
    defaultValues: {
      start_point: 0,
      limit: 10,
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUList, dailySaleInsuranceSummaryList, reportBUInsuranceList, selectedInsurance } = useSelector(
    (state) => state.ReportsSlice
  );

  const [show, setShow] = useState(false);

  const [selectedBranches, setSelectedBranches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    business_unit_id: selectedBranches || [],
    insurnaceIds: [],
    start_point: 0,
    limit: rowsPerPage,
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
  };

  const fetchList = () => {
    setLoading(true);
    var arr1 = [];
    var arr2 = [];
    selectedInsurance?.map((item) => {
      arr1.push(item?.id);
    });
    selectedBranches?.map((item) => {
      arr2.push(item?.id);
    });
    body.business_unit_id = arr2 || [];
    body.insurnaceIds = arr1;
    body.limit = rowsPerPage;
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));

    dispatch(GetDailySaleInsuranceSummary(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (userData?.id && reportBUList?.length === 0) {
      setLoading(true);
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buId = data[0]?.id;
          setSelectedBranches([data[0]]);
          dispatch(GetReportBUInsurance(buId));

          const body = {
            business_unit_id: [buId],
            insurnaceIds: [],
            start_point: 0,
            limit: 10,
            start_date: getDateFormate(getToday()),
            end_date: getDateFormate(getToday()),
          };
          dispatch(GetDailySaleInsuranceSummary(body))
            .unwrap()
            .then(({ data }) => {
              setTotalRows(data?.total_rows);
              setLoading(false);
            });
        });
    }
  }, []);

  const handleFilters = () => {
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
    var arr1 = [];
    var arr2 = [];
    selectedInsurance?.map((item) => {
      arr1.push(item?.id);
    });
    selectedBranches?.map((item) => {
      arr2.push(item?.id);
    });
    const body = {
      business_unit_id: arr2 || [],
      insurnaceIds: arr1,
      start_date: getDateFormate(watch('start_date')),
      end_date: getDateFormate(watch('end_date')),
      type: 'Insurance',
    };
    dispatch(ExportdailySaleSummary(body));
  };

  const filters = (
    <Grid
      container
      spacing={2}
      marginTop
      component="form"
      noValidate
      onSubmit={handleSubmit((data) => handleFilters(data))}
    >
      <Grid item xs={12} md={3}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={1}
          size="small"
          options={reportBUList}
          disableCloseOnSelect={true}
          value={selectedBranches}
          onChange={(_, newValue) => setSelectedBranches(newValue)}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => (
            <TextField focused {...params} label={t('Branch')} placeholder="Select multiple.." />
          )}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={1}
          size="small"
          options={reportBUInsuranceList}
          disableCloseOnSelect={true}
          getOptionLabel={(option) => option?.name}
          value={selectedInsurance}
          onChange={(_, newValue) => dispatch(handleSelectedInsurance(newValue))}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => (
            <TextField focused {...params} label={t('Insurance Company')} placeholder="Select multiple.." />
          )}
        />
      </Grid>
      <Grid item xs={6} md={2}>
        <MuiDatePicker
          name="start_date"
          label={t('Start date')}
          maxDate={watch('end_date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={2}>
        <MuiDatePicker
          name="end_date"
          label={t('End Date')}
          minDate={watch('start_date')}
          inputFormat="dd-MM-yyyy"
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
            insurance Sales Summary
          </HeadTitle>
          <Wrapper>
            <MoreIcon onClick={(event) => setShow(event.currentTarget)} />
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem>export as pdf</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>export as excel</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <InsuranceSalesRptTable
          tableData={dailySaleInsuranceSummaryList?.data}
          filters={filters}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
        <InsuranceSalesTableFooter calcInfo={dailySaleInsuranceSummaryList?.calculation_Info} />
      </Box>
    </>
  );
};

export default InsuranceSalesReport;

const insuranceStyle = {
  '& .MuiAutocomplete-tag': {
    height: '1.4rem',
    fontSize: '12px !important',
    maxWidth: '70px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};
