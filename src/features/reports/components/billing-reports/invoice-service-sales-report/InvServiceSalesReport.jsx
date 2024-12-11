import {
  Autocomplete,
  Box,
  Checkbox,
  Chip,
  CircularProgress,
  FormControlLabel,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { debounceFunc, getDateFormate, getToday } from 'src/constants/helper';
import {
  ExportInvoiceServiceSaleSummary,
  GetInvoiceServiceSaleSummary,
  GetReportBUApi,
  SearchUsedServices,
} from '../../../config/ReportsApi';
import DropDown from 'src/components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { useRef } from 'react';
import InvServiceSalesRptTable from './InvServiceSalesRptTable';
import InvServiceSalesRptTableFooter from './InvServiceSalesRptTableFooter';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const InvServiceSalesReport = () => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      start_point: 0,
      limit: 10,
      patient_id: '',
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUList, invoiceServiceSaleSummaryList, searchUsedServicesList } = useSelector(
    (state) => state.ReportsSlice
  );
  // console.log(searchUsedServicesList);

  const [show, setShow] = useState(false);

  const [selectedBranches, setSelectedBranches] = useState([]);
  const [selectedPatients, setSelectedPatients] = useState([]);
  const [searchPatient, setSearchPatient] = useState('');
  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    business_unit_id: selectedBranches || [],
    search: [],
    start_point: 0,
    limit: rowsPerPage,
    patient_id: '',
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
  };

  const fetchList = () => {
    setLoading(true);
    var arr1 = [];
    var arr2 = [];
    selectedPatients?.map((item) => {
      arr1.push(item?.service_code);
    });
    selectedBranches?.map((item) => {
      arr2.push(item?.id);
    });
    body.business_unit_id = arr2 || [];
    body.search = arr1;
    body.patient_id = watch('patient_id') || '';
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));

    dispatch(GetInvoiceServiceSaleSummary(body))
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
          setSelectedBranches([data[0]]);

          const body = {
            business_unit_id: [buId],
            search: [],
            start_point: 0,
            limit: 10,
            patient_id: watch('patient_id') || '',
            start_date: getDateFormate(getToday()),
            end_date: getDateFormate(getToday()),
          };
          dispatch(GetInvoiceServiceSaleSummary(body))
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

  const handleSearchService = React.useCallback(
    debounceFunc(() => {
      var arr2 = [];
      selectedBranches?.map((item) => {
        arr2.push(item?.id);
      });
      setSearchLoading(true);
      return dispatch(
        SearchUsedServices({
          search: searchRef.current,
          business_unit_id: arr2,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setSearchLoading(false);
          }
        });
    }, 1000),
    []
  );

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
  };

  const downloadExcel = () => {
    var arr1 = [];
    var arr2 = [];
    selectedPatients?.map((item) => {
      arr1.push(item?.service_code);
    });
    selectedBranches?.map((item) => {
      arr2.push(item?.id);
    });
    const body = {
      business_unit_id: arr2 || [],
      search: arr1,
      patient_id: watch('patient_id') || '',
      start_date: getDateFormate(watch('start_date')),
      end_date: getDateFormate(watch('end_date')),
    };
    dispatch(ExportInvoiceServiceSaleSummary(body));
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
          renderInput={(params) => <TextField focused {...params} label={t('Branch')} placeholder="Search.." />}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          innerRef={searchRef}
          limitTags={1}
          size="small"
          options={searchUsedServicesList}
          disableCloseOnSelect={true}
          loading={searchLoading}
          getOptionLabel={(option) => option?.service_code}
          inputValue={searchPatient}
          onInputChange={(_, newValue) => {
            searchRef.current = newValue;
            setSearchPatient(newValue);
          }}
          value={selectedPatients}
          onChange={(_, newValue) => setSelectedPatients(newValue)}
          renderTags={(tagValue, getTagProps) =>
            tagValue
              ?.slice(0, 2)
              ?.map((option, index) => (
                <Chip
                  {...getTagProps({ index })}
                  label={`${option?.service_code} - ${option?.service_description_english}`}
                />
              ))
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel
                label={`${option?.service_code} - ${option?.service_description_english}`}
                control={<Checkbox size="sm" checked={selected} />}
              />
            </li>
          )}
          renderInput={(params) => {
            params.inputProps.onKeyDown = handleSearchService || null;
            params.InputProps.endAdornment = (
              <>
                <InputAdornment position="end">
                  {searchLoading && <CircularProgress color="inherit" size={20} />}
                </InputAdornment>
                {params.InputProps.endAdornment}
              </>
            );
            return <TextField {...params} label={t('Search Service')} placeholder="Select multiple.." focused />;
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('Start Date')}
          selected={watch('start_date')}
          onChange={(newValue) => setValue('start_date', newValue)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('End Date')}
          selected={watch('end_date')}
          onChange={(newValue) => setValue('end_date', newValue)}
        />
      </Grid>
      <Grid item xs={12} md={2}>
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
            {t('invoice_service_sale_summary')}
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
        <InvServiceSalesRptTable
          tableData={invoiceServiceSaleSummaryList?.data}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
        <InvServiceSalesRptTableFooter calcInfo={invoiceServiceSaleSummaryList} />
      </Box>
    </>
  );
};

export default InvServiceSalesReport;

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
