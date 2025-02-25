import {
  Autocomplete,
  Box,
  Checkbox,
  Chip,
  FormControlLabel,
  Grid,
  IconButton,
  MenuItem,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { getDateFormate, getToday } from 'src/constants/helper';
import {
  ExportMonthlySalesSummary,
  GetMonthlySalesReport,
  GetReportBUApi,
  GetReportBUCredit,
  GetReportBUInsurance,
} from '../../../config/ReportsApi';
import DropDown from 'src/components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import MonthlySalesRptTable from './MonthlySalesRptTable';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok';

const MonthlySalesReport = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      business_unit_id: '',
      patient_id: '',
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUList, monthlySalesSummaryList, reportBUCreditList, reportBUInsuranceList } = useSelector(
    (state) => state.ReportsSlice
  );

  const [show, setShow] = useState(false);

  //   const [selectedBranches, setSelectedBranches] = useState([]);
  const [selectedSaleType, setSelectedSaleType] = useState([]);
  const [selectedInsCompanies, setSelectedInsCompanies] = useState([]);
  const [selectedCreditCompanies, setSelectedCreditCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    business_unit_id: [watch('business_unit_id')?.id] || [],
    type: selectedSaleType || [],
    insurance_company_id: selectedInsCompanies || [],
    credit_company_id: selectedCreditCompanies || [],
    start_point: 0,
    limit: 10,
    patient_id: '',
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
  };

  const fetchList = () => {
    setLoading(true);
    // var arr1 = [];
    var arr2 = [];
    var arr3 = [];
    // selectedBranches?.map((item) => {
    //   arr1.push(item?.id);
    // });
    selectedInsCompanies?.map((item) => {
      arr2.push(item?.id);
    });
    selectedCreditCompanies?.map((item) => {
      arr3.push(item?.id);
    });
    body.business_unit_id = [watch('business_unit_id')?.id] || [];
    body.type = selectedSaleType || [];
    body.insurance_company_id = arr2 || [];
    body.credit_company_id = arr3 || [];
    body.patient_id = watch('patient_id') || '';
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));

    dispatch(GetMonthlySalesReport(body))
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
        .then(({ data }) => {
          if (data?.success) {
            const buId = data?.data?.[0]?.id;
            setValue('business_unit_id', data?.data?.[0]);
            dispatch(GetReportBUCredit(buId));
            dispatch(GetReportBUInsurance(buId));
            body.business_unit_id = [buId];
            body.patient_id = watch('patient_id') || '';
            dispatch(GetMonthlySalesReport(body))
              .unwrap()
              .then(({ data }) => {
                setTotalRows(data?.total_rows);
                setLoading(false);
              });
          }
        });
    }
  }, []);

  const handleFilters = () => {
    fetchList();
  };

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
    body.patient_id = newValue || '';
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

  const handleBillType = (newValue) => {
    setSelectedSaleType(newValue);
    if (!newValue.includes('Insurance')) {
      setSelectedInsCompanies([]);
    }
    if (!newValue.includes('Credit')) {
      setSelectedCreditCompanies([]);
    }
  };

  const downloadExcel = () => {
    // var arr1 = [];
    var arr2 = [];
    var arr3 = [];
    // selectedBranches?.map((item) => {
    //   arr1.push(item?.id);
    // });
    selectedInsCompanies?.map((item) => {
      arr2.push(item?.id);
    });
    selectedCreditCompanies?.map((item) => {
      arr3.push(item?.id);
    });
    body.business_unit_id = [watch('business_unit_id')?.id] || [];
    body.type = selectedSaleType || [];
    body.insurance_company_id = arr2 || [];
    body.credit_company_id = arr3 || [];
    body.patient_id = watch('patient_id') || '';
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));
    dispatch(ExportMonthlySalesSummary(body));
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
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('branch')}
          disableClearable={true}
          list={reportBUList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name || ''}
          changehandler={(newValue) => {
            setSelectedInsCompanies([]);
            setSelectedCreditCompanies([]);
            dispatch(GetReportBUCredit(newValue?.id));
            dispatch(GetReportBUInsurance(newValue?.id));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={1}
          size="small"
          options={['Cash', 'Credit', 'Insurance']}
          value={selectedSaleType}
          onChange={(_, newValue) => handleBillType(newValue)}
          getOptionLabel={(option) => option || ''}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => (
            <TextField focused {...params} label={t('bill_type')} placeholder={t('select_multiple')} />
          )}
        />
      </Grid>
      {selectedSaleType.includes('Insurance') && (
        <Grid item xs={12} sm={6} md={3} xl={2}>
          <Autocomplete
            multiple
            sx={insuranceStyle}
            limitTags={1}
            size="small"
            options={reportBUInsuranceList}
            disableCloseOnSelect={true}
            value={selectedInsCompanies}
            onChange={(_, newValue) => setSelectedInsCompanies(newValue)}
            getOptionLabel={(option) => option?.name || reportBUInsuranceList[0]?.name}
            renderTags={(tagValue, getTagProps) =>
              tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
            }
            renderOption={(props, option, { selected }) => (
              <li {...props}>
                <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
              </li>
            )}
            renderInput={(params) => (
              <TextField focused {...params} label={t('insurance_company')} placeholder={t('select_multiple')} />
            )}
          // onOpen={() => dispatch(GetReportBUInsurance(watch('business_unit_id')?.id || reportBUList[0]?.id))}
          />
        </Grid>
      )}
      {selectedSaleType.includes('Credit') && (
        <Grid item xs={12} sm={6} md={3} xl={2}>
          <Autocomplete
            multiple
            sx={insuranceStyle}
            limitTags={1}
            size="small"
            options={reportBUCreditList}
            disableCloseOnSelect={true}
            value={selectedCreditCompanies}
            onChange={(_, newValue) => setSelectedCreditCompanies(newValue)}
            getOptionLabel={(option) => option?.name || reportBUCreditList[0]?.name}
            renderTags={(tagValue, getTagProps) =>
              tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
            }
            renderOption={(props, option, { selected }) => (
              <li {...props}>
                <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
              </li>
            )}
            renderInput={(params) => (
              <TextField focused {...params} label={t('credit_company_name')} placeholder={t('select_multiple')} />
            )}
          // onOpen={() => dispatch(GetReportBUCredit(watch('business_unit_id')?.id || reportBUList[0]?.id))}
          />
        </Grid>
      )}
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePickerFrmHok
          label={t('start_date')}
          name="start_date"
          selected={watch('start_date')}
          onChange={(newValue) => setValue('start_date', newValue)}
          isRequired={true}
          errors={errors}
          control={control}
          rules={{
            required: true
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePickerFrmHok
          label={t('end_date')}
          name="end_date"
          selected={watch('end_date')}
          onChange={(newValue) => setValue('end_date', newValue)}
          errors={errors}
          isRequired={true}
          control={control}
          rules={{
            required: true
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiSubmitBtn marginLeft="0" text={t('filter')} />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            {t('monthly_sales_summary')}
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem disabled>{t('export_as_pdf')}</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>{t('export_as_excel')}</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <Box mb={2}>{filters}</Box>
        <MonthlySalesRptTable
          tableData={monthlySalesSummaryList?.data}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
        {/* <InvSalesRptTableFooter calcInfo={monthlySalesSummaryList} /> */}
      </Box>
    </>
  );
};

export default MonthlySalesReport;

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

//<Grid item xs={12} sm={6} md={3} xl={2}>
// <Autocomplete
//   multiple
//   sx={insuranceStyle}
//   limitTags={1}
//   size="small"
//   options={reportBUList}
//   disableCloseOnSelect={true}
//   value={selectedBranches}
//   onChange={(_, newValue) => setSelectedBranches(newValue)}
//   getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
//   renderTags={(tagValue, getTagProps) =>
//     tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
//   }
//   renderOption={(props, option, { selected }) => (
//     <li {...props}>
//       <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
//     </li>
//   )}
//   renderInput={(params) => (
//     <TextField focused {...params} label={t('Branch')} placeholder="Select multiple.." />
//   )}
// />
// </Grid>
