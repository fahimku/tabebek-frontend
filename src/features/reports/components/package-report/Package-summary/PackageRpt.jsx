import { Autocomplete, Box, Grid, IconButton, MenuItem, TextField } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { getDateFormate, getToday } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
// import PackageRptTableFooter from './PackageRptTableFooter';
import PackageRptTable from './PackageRptTable';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import MuiTextField from 'src/components/form/MuiTextField';
import { GetReportBUApi, GetDoctorsBUApi, GetPackageSummary } from '../../../config/ReportsApi';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import moment from 'moment';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const PackageRpt = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: '',
      order_number: '',
      staff_id: '',
      patient_id: '',
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { reportBUList, packageSummaryList } = useSelector((state) => state.ReportsSlice);

  const [show, setShow] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    order_number: watch('order_number'),
    business_unit_id: watch('business_unit_id')?.id || '',
    staff_id: watch('staff_id')?.id || '',
    start_point: 0,
    limit: rowsPerPage,
    patient_id: watch('patient_id') || '',
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
    status: '',
  };

  const fetchList = () => {
    setLoading(true);

    body.business_unit_id = watch('business_unit_id').id || '';
    body.patient_id = watch('patient_id') || '';
    body.staff_id = watch('staff_id').id || '';
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));
    body.order_number = watch('order_number') || '';
    body.status = watch('status') || '';

    dispatch(GetPackageSummary(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetDoctorsBUApi(logedinBusinessunitList[0]?.id))
      .unwrap()
      .then(({ data }) => {
        setDoctors(data?.data || []);
      });
    if (userData?.id) dispatch(GetReportBUApi(userData?.id));
    fetchList();
  }, []);

  const handleFilters = () => {
    body.start_point = 0;
    body.limit = 10;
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

  const handleBusinessUnitId = (newValue) => {
    setValue('business_unit_id', newValue || '');
    body.business_unit_id = newValue || '';
  };

  const handleStaffId = (newValue) => {
    setValue('staff_id', newValue || '');
    body.staff_id = newValue || '';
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
          sx={insuranceStyle}
          size="small"
          options={logedinBusinessunitList}
          onChange={(_, newValue) => handleBusinessUnitId(newValue)}
          getOptionLabel={(option) => option?.name || ''}
          renderInput={(params) => <TextField focused {...params} label={t('business_units')} placeholder={t('choose')} />}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          sx={insuranceStyle}
          size="small"
          options={doctors}
          onChange={(_, newValue) => handleStaffId(newValue)}
          getOptionLabel={(option) => option?.name || ''}
          renderInput={(params) => <TextField focused {...params} label={t('doctors')} placeholder={t('choose')} />}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiTextField
          name="order_number"
          label={t('Order Number')}
          type="number"
          placeholder="123456"
          // changehandler={(newValue) => handleSearch(newValue)}
          changehandler={(newValue) => setValue('order_number', newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={watch('start_date')}
          onChange={(date) => setValue('start_date', date)}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={watch('end_date')}
          onChange={(date) => setValue('end_date', date)}
        />
      </Grid>
      <Grid item xs={12} md={2}>
        <MuiSubmitBtn text={t('filter')} marginLeft="0" />
      </Grid>
    </Grid>
  );

  const downloadExcel = async () => {
    // Flatten the array

    dispatch(GetPackageSummary(body)).unwrap().then(({ data }) => {
      var flattenedArray = [];
      if (data?.data && data?.data?.length > 0) {
        flattenedArray = data?.data?.reduce((result, row) => {
          var sum = row?.receipt_amount + row?.credit_applied + row?.invoice_receipt;
          result.push([
            moment(row?.create_date).format('DD-MM-YYYY'),
            `${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''}`,
            row?.patient_information?.patient_mrn,
            row?.patient_information?.iqama_id_no,
            row?.patient_information?.country_information?.name,
            row?.docStr,
            row?.specialityStr,
            row?.order_number ? `SO - ${row?.order_number || ''}` : `DRFT - ${row?.draft_number || ''}`,
            `PKG - ${row?.code || ''}`,
            row?.english_description,
            row?.pkgQty,
            row?.price,
            row?.discount_amount,
            row?.net_amount,
            sum > row?.net_amount ? row?.net_amount : sum,
            row?.status,
          ]);

          return result;
        }, []);
      }

      flattenedArray?.push([]);

      var mainTitles = [
        'From Date',
        'Patient Name',
        'MRN',
        'ID / Iqama',
        'Nationality',
        'Practitioner',
        'Department',
        'SO No.',
        'Package Code',
        'Description',
        'Qty',
        'Package Price',
        'Discount Amount',
        'Net Amount',
        'Paid Amount',
        'Status',
      ];

      handleDownloadXLSX([mainTitles, ...(flattenedArray || [])], 'PackageSummaryReport');
    })

  };

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            {t('package_summary')}
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
          </Wrapper>
        </TitleWrapper>
        <Box mb={2}>{filters}</Box>
        <PackageRptTable
          tableData={packageSummaryList?.data}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
        {/* <PackageRptTableFooter calcInfo={packageSummaryList?.calculation_Info} /> */}
      </Box>
      {/* menu */}
      {show && (
        <DropDown ddlist={[]} control={show} setcontrol={setShow}>
          <MenuItem disabled>{t('export_as_pdf')}</MenuItem>
          <MenuItem onClick={() => downloadExcel()}>{t('export_as_excel')}</MenuItem>
        </DropDown>
      )}
    </>
  );
};

export default PackageRpt;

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
