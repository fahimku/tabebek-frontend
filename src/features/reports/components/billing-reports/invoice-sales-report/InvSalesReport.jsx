import { Box, Grid, IconButton, MenuItem } from '@mui/material';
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
  ExportInvoiceSaleSummary,
  GetInvoiceSaleSummary,
  GetReportBUApi,
  GetReportBUCredit,
  GetReportBUInsurance,
} from '../../../config/ReportsApi';
import DropDown from 'src/components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import InvServiceSalesRptTable from './InvSalesRptTable';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
import InvSalesRptTableFooter from './InvSalesRptTableFooter';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const InvSalesReport = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: '',
      bill_type: '',
      creditorIds: '',
      insurnaceIds: '',
      start_point: 0,
      limit: 10,
      patient_id: '',
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUList, invoiceSaleSummaryList, reportBUCreditList, reportBUInsuranceList } = useSelector(
    (state) => state.ReportsSlice
  );

  const [show, setShow] = useState(false);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    business_unit_id: watch('business_unit_id') || '',
    creditorIds: watch('creditorIds') || '',
    insurnaceIds: watch('insurnaceIds') || '',
    start_point: 0,
    patient_id: '',
    bill_type: watch('bill_type'),
    limit: rowsPerPage,
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
  };

  const fetchList = () => {
    setLoading(true);
    body.business_unit_id = watch('business_unit_id')?.id || '';
    body.insurnaceIds = watch('insurnaceIds')?.id || '';
    body.creditorIds = watch('creditorIds')?.id || '';
    body.patient_id = watch('patient_id') || '';
    body.bill_type = watch('bill_type') || '';
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));

    dispatch(GetInvoiceSaleSummary(body))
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
          var buId = data[0]?.id;
          setValue('business_unit_id', data[0]);

          const body = {
            business_unit_id: buId,
            creditorIds: '',
            insurnaceIds: '',
            start_point: 0,
            patient_id: '',
            bill_type: '',
            limit: 10,
            start_date: getDateFormate(getToday()),
            end_date: getDateFormate(getToday()),
          };
          dispatch(GetInvoiceSaleSummary(body))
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

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
  };

  const handleBillType = (newValue) => {
    if (newValue === 'Cash') {
      setValue('creditorIds', '');
      setValue('insurnaceIds', '');
      body.bill_type = newValue;
    } else if (newValue === 'Insurance') {
      setValue('creditorIds', '');
      body.bill_type = 'Insurance';
    } else {
      setValue('insurnaceIds', '');
      body.bill_type = 'Credit';
    }
  };

  const downloadExcel = () => {
    const body = {
      business_unit_id: watch('business_unit_id')?.id || '',
      creditorIds: watch('creditorIds')?.id || '',
      insurnaceIds: watch('insurnaceIds')?.id || '',
      patient_id: watch('patient_id') || '',
      bill_type: watch('bill_type') || '',
      start_date: getDateFormate(watch('start_date')),
      end_date: getDateFormate(watch('end_date')),
    };
    dispatch(ExportInvoiceSaleSummary(body));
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
      <Grid item xs={12} sm={6} md={4} lg={2}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Branch')}
          disableClearable={true}
          list={reportBUList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name || ''}
          changehandler={(newValue) => {
            setValue('creditorIds', '');
            setValue('insurnaceIds', '');
            dispatch(GetReportBUCredit(newValue?.id));
            dispatch(GetReportBUInsurance(newValue?.id));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={2}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={2}>
        <MuiSelect
          name="bill_type"
          label="Bill Type"
          changeHandler={(newValue) => handleBillType(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">All</MenuItem>
          {['Cash', 'Credit', 'Insurance'].map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      {(watch('bill_type') === 'Insurance' || watch('bill_type') === '') && (
        <Grid item xs={12} sm={6} md={4} lg={2}>
          <MuiAutoComplete
            name="insurnaceIds"
            label={t('Insurance Company')}
            disableClearable={true}
            list={reportBUInsuranceList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            onOpen={() => dispatch(GetReportBUInsurance(watch('business_unit_id')?.id || reportBUList[0]?.id))}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      )}
      {(watch('bill_type') === 'Credit' || watch('bill_type') === '') && (
        <Grid item xs={12} sm={6} md={4} lg={2}>
          <MuiAutoComplete
            name="creditorIds"
            label={t('Credit Company')}
            disableClearable={true}
            list={reportBUCreditList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            onOpen={() => dispatch(GetReportBUCredit(watch('business_unit_id')?.id || reportBUList[0]?.id))}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      )}
      <Grid item xs={12} sm={6} md={4} lg={2}>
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
      <Grid item xs={12} sm={6} md={4} lg={2}>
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
        <MuiSubmitBtn text={t('filter')} marginLeft="0px" />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Invoice Sale Summary
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem>Export as pdf</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>Export as excel</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <InvServiceSalesRptTable
          tableData={invoiceSaleSummaryList?.data}
          filters={filters}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
        <InvSalesRptTableFooter calcInfo={invoiceSaleSummaryList} />
      </Box>
    </>
  );
};

export default InvSalesReport;

{
  /* <Autocomplete
multiple
sx={insuranceStyle}
limitTags={1}
size="small"
options={reportBUCreditList}
disableCloseOnSelect={true}
getOptionLabel={(option) => option?.name}
value={selectedCreditors}
onChange={(_, newValue) => setSelectedCreditors(newValue)}
renderTags={(tagValue, getTagProps) =>
  tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
}
renderOption={(props, option, { selected }) => (
  <li {...props}>
    <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
  </li>
)}
renderInput={(params) => (
  <TextField focused {...params} label={t('Credit Company')} placeholder="Select multiple.." />
)}
/> */
}
