import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, MenuItem, TextField } from '@mui/material';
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
import PackageAssignmentTable from './PackageAssignmentTable';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import MuiTextField from 'src/components/form/MuiTextField';
import {
  GetReportBUApi,
  ExportPackageSummary,
  GetDoctorsBUApi,
  GetPackageAssignment,
  ExportPackageAssignment,
} from '../../../config/ReportsApi';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';

const PackageAssignment = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const searchRef = useRef();
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      search: '',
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
  const { reportBUList, packageAssignmentList } = useSelector((state) => state.ReportsSlice);

  const [show, setShow] = useState(false);

  const [selectedBranches, setSelectedBranches] = useState([]);
  const [selectedPackageType, setSelectedPackageType] = useState([]);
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
  };

  const fetchList = () => {
    setLoading(true);

    body.business_unit_id = watch('business_unit_id').id || '';
    body.patient_id = watch('patient_id') || '';
    body.staff_id = watch('staff_id').id || '';
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));
    body.order_number = watch('order_number') || '';

    dispatch(GetPackageAssignment(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    dispatch(GetDoctorsBUApi(userData?.default_login_business_unit_id))
      .unwrap()
      .then(({ data }) => {
        setDoctors(data?.data || []);
      });

    if (userData?.id) {
      setLoading(true);
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          setSelectedBranches([data[0]]);

          const body = {
            search: watch('search'),
            business_unit_id: watch('business_unit_id').id || '',
            staff_id: watch('staff_id').id || '',
            start_point: 0,
            limit: 10,
            patient_id: watch('patient_id') || '',
            start_date: getDateFormate(getToday()),
            end_date: getDateFormate(getToday()),
            order_number: watch('order_number'),
          };

          dispatch(GetPackageAssignment(body))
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
  const handleBusinessUnitId = (newValue) => {
    setValue('business_unit_id', newValue || '');
    body.business_unit_id = newValue || '';
  };
  const handleStaffId = (newValue) => {
    setValue('staff_id', newValue || '');
    body.staff_id = newValue || '';
  };

  const downloadExcel = () => {
    const body = {
      search: watch('search'),
      business_unit_id: watch('business_unit_id').id || '',
      staff_id: watch('staff_id').id || '',
      patient_id: watch('patient_id') || '',
      start_date: getDateFormate(getToday()),
      end_date: getDateFormate(getToday()),
      order_number: watch('order_number'),
      start_point: 0,
      limit: 99999999999999,
    };

    dispatch(ExportPackageAssignment(body))
      .unwrap()
      .then(async ({ data }) => {
        const getText = (row) => {
          let tax = 0,
            taxE = 0,
            sessionAmount = 0,
            discountAmount = 0,
            grossAmount = 0,
            avldAmount = 0,
            blncSessions = 0;
          row?.services?.forEach((i) => {
            i?.services?.length > 0 &&
              i?.services?.forEach((j) => {
                tax += j.vat;
                taxE += j.vat_exemption;
                grossAmount += j.gross_amount;
                sessionAmount += j.gross_amount;
                discountAmount += j.discount_amount;
                avldAmount += j.price * j.consume_quantity;
                const getPaidQty = j.quantity - j.consume_quantity;
                blncSessions += j.price * getPaidQty;
              });
          });
          return { tax, taxE, grossAmount, blncSessions, avldAmount, sessionAmount, discountAmount };
        };

        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
            // Add speciality to the result array
            result.push([
              getDateFormate(new Date(row?.create_date)),
              row?.speciality_name,
              row?.patient_mrn,
              `${row?.first_name} ${row?.middle_name} ${row?.family_name}`,
              row?.country_name,
              row?.iqama_id_no,
              row?.practitioner_name,
              'asking',
              row?.status,
              row?.grand_total,
              getText(row).tax,
              getText(row).taxE,
              getText(row).grossAmount,
              row?.paid_total,
              row?.pending_total,
              'Availed Amount without Tax',
              'Availed Amount with Tax',
              'Package Balance Amount without tax',
              'Package Balance Amount with tax',
              row?.pending_total,
              row?.quantity,
              getText(row).session,
              getText(row).discount,
              getText(row).avld,
              getText(row).blncSe,
              row?.pending_total,
              row?.services.map((v) => v.english_description).join(', '),
              row?.services?.map((val) => val?.services?.map((v) => v.code).join(', ')).join(', '),
              row?.services?.map((val) => val?.services?.map((v) => v.english_description).join(', ')).join(', '),
              row?.paid_total,
              'Payment mode',
              'referecnce',
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            [
              'From Date',
              'Department',
              'Patient MRN',
              'Patient Name',
              'Nationality',
              'NID or Iqama ID',
              'Healthcare Practitioner',
              'Package Code',
              'Status',
              'Package price with Tax',
              'Tax',
              'Tax Exemption',
              'Package Price without Tax',
              'Paid Amount',
              'OutStanding Amount',
              'Availed Amount without Tax',
              'Availed Amount with Tax',
              'Package Balance Amount without tax',
              'Package Balance Amount with tax',
              'Patient Balance',
              'Sessions',
              'Session Amount',
              'Availed Sessions',
              'Availed Amount',
              'Balance Sessions',
              'Healthcare Package Assignment: Balance Amount',
              'Description',
              'Item Code',
              'Item Name',
              'Healthcare Package Assignment: Paid Amount',
              'Mode Of Payment',
              'Cheque/Reference No',
            ],
            ...(flattenedArray || []),
          ],
          'AppointmentSummaryList'
        );
      });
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
          sx={insuranceStyle}
          size="small"
          options={logedinBusinessunitList}
          onChange={(_, newValue) => handleBusinessUnitId(newValue)}
          getOptionLabel={(option) => option?.name || ''}
          renderInput={(params) => <TextField focused {...params} label={t('Business Unites')} placeholder="chose" />}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <Autocomplete
          sx={insuranceStyle}
          size="small"
          options={doctors}
          onChange={(_, newValue) => handleStaffId(newValue)}
          getOptionLabel={(option) => option?.name || ''}
          renderInput={(params) => <TextField focused {...params} label={t('Doctors')} placeholder="chose" />}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>

      <Grid item xs={12} md={3}>
        <MuiTextField
          name="search"
          label={t('Order Number')}
          placeholder="Search Order Number..."
          // changehandler={(newValue) => handleSearch(newValue)}
          changehandler={(newValue) => setValue('order_number', newValue)}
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
            Package Assignment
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
        <PackageAssignmentTable
          tableData={packageAssignmentList?.data}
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

export default PackageAssignment;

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
