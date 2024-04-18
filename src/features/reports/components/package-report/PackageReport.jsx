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
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { debounceFunc, getDateFormate, getToday } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
import { useRef } from 'react';
// import PackageRptTableFooter from './PackageRptTableFooter';
import PackageRptTable from './PackageRptTable';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import MuiTextField from 'src/components/form/MuiTextField';
import { GetReportBUApi, ExportPackageSummary, GetPackageSummary } from '../../config/ReportsApi';
import { reportTableWrapper } from '../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const PackageReport = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const searchRef = useRef();
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      search: '',
      patient_id: '',
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUList, packageSummaryList } = useSelector((state) => state.ReportsSlice);

  const [show, setShow] = useState(false);

  const [selectedBranches, setSelectedBranches] = useState([]);
  const [selectedPackageType, setSelectedPackageType] = useState([]);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    search: watch('search'),
    business_unit_id: [watch('business_unit_id')?.id] || reportBUList[0]?.id,
    start_point: 0,
    limit: rowsPerPage,
    package_type: [],
    patient_id: watch('patient_id'),
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
  };

  const fetchList = () => {
    setLoading(true);
    var arr2 = [];
    selectedBranches?.map((item) => {
      arr2.push(item?.id);
    });
    body.business_unit_id = arr2 || [];
    body.package_type = selectedPackageType;
    body.patient_id = watch('patient_id');
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));

    dispatch(GetPackageSummary(body))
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
            search: watch('search'),
            business_unit_id: [buId],
            start_point: 0,
            limit: 10,
            package_type: selectedPackageType || [],
            patient_id: watch('patient_id') || '',
            start_date: getDateFormate(getToday()),
            end_date: getDateFormate(getToday()),
          };
          dispatch(GetPackageSummary(body))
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
    body.patient_id = newValue || '';
  };

  const handleSearch = debounceFunc((newValue) => {
    searchRef.current = newValue;
    body.patient_id = searchRef.current;
    // return dispatch(GetReviewApr(body));
  }, 1000);

  const downloadExcel = () => {
    var arr2 = [];
    selectedBranches?.map((item) => {
      arr2.push(item?.id);
    });
    const body = {
      search: watch('search'),
      business_unit_id: arr2 || [],
      start_point: 0,
      limit: 10,
      package_type: selectedPackageType || [],
      patient_id: watch('patient_id'),
      start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
      end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
    };
    dispatch(ExportPackageSummary(body));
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
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>
      <Grid item xs={12} md={3}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={1}
          size="small"
          options={['Cash', 'Credit', 'Insurance']}
          value={selectedPackageType}
          onChange={(_, newValue) => setSelectedPackageType(newValue)}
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
            <TextField focused {...params} label={t('Package Type')} placeholder="Select multiple.." />
          )}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiTextField
          name="search"
          label={t('Search by')}
          placeholder="Code/Name (package,service)"
          changehandler={(newValue) => handleSearch(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={3}>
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
      <Grid item xs={6} md={3}>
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
        <MuiSubmitBtn text={t('filter')} marginLeft="0" />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Package Summary
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem disabled>Export as pdf</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>Export as excel</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <PackageRptTable
          tableData={packageSummaryList?.data}
          filters={filters}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
        {/* <PackageRptTableFooter calcInfo={packageSummaryList?.calculation_Info} /> */}
      </Box>
    </>
  );
};

export default PackageReport;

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
