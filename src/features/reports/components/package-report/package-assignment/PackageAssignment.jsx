import { Autocomplete, Box, Grid, IconButton, MenuItem, TextField } from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { getDateFormate, getToday } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
// import PackageRptTableFooter from './PackageRptTableFooter';
import PackageAssignmentTable, {
  getPaymentMethods,
  getPkgCode,
  getServiceCode,
  getText,
  withOutTaxCalc,
  withTaxCalc,
} from './PackageAssignmentTable';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import MuiTextField from 'src/components/form/MuiTextField';
import {
  GetReportBUApi,
  GetDoctorsBUApi,
  GetPackageAssignment,
  ExportPackageAssignment,
} from '../../../config/ReportsApi';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import moment from 'moment';

const PackageAssignment = () => {
  const dispatch = useDispatch();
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

  const downloadExcel = async () => {
    // set limit logic
    const totalRecords = totalRows;
    const batchSize = 500;

    const recordsArray = [];
    let currentBatch = [];

    for (let i = 1; i <= totalRecords; i++) {
      // Push the current record to the current batch
      currentBatch.push(i);

      // If the current batch size reaches 1000 or it's the last record
      if (currentBatch.length === batchSize || i === totalRecords) {
        // Push the current batch to the records array
        recordsArray.push(currentBatch);

        // Reset the current batch
        currentBatch = [];
      }
    }

    console.log(recordsArray);

    // return paginationArray;
    // return;
    // const fetchArr = [];
    // let count = 0;
    // for (const iterator of recordsArray) {
    //   const body = {
    //     search: watch('search'),
    //     business_unit_id: watch('business_unit_id').id || '',
    //     staff_id: watch('staff_id').id || '',
    //     patient_id: watch('patient_id') || '',
    //     start_date: getDateFormate(watch('start_date')),
    //     end_date: getDateFormate(watch('end_date')),
    //     order_number: watch('order_number'),
    //     start_point: count,
    //     limit: 500,
    //   };

    //   dispatch(ExportPackageAssignment(body))
    //     .unwrap()
    //     .then(async ({ data }) => {
    //       count + 1;
    //       fetchArr.push(data?.data);
    //     });
    // }
    // console.log('fetchArr ::', fetchArr);

    const fetchPromises = recordsArray.map((batch, index) => {
      const body = {
        search: watch('search'),
        business_unit_id: watch('business_unit_id').id || '',
        staff_id: watch('staff_id').id || '',
        patient_id: watch('patient_id') || '',
        start_date: getDateFormate(watch('start_date')),
        end_date: getDateFormate(watch('end_date')),
        order_number: watch('order_number'),
        start_point: index, // Adjust this according to your API
        limit: 500,
      };

      return dispatch(ExportPackageAssignment(body))
        .unwrap()
        .then(({ data }) => data?.data);
    });
    try {
      
      const fetchArr = await Promise.all(fetchPromises);
      console.log('fetchArr:', fetchArr);

      const flattenedArray = fetchArr.reduce((result, rowData) => {
        if (Array.isArray(rowData)) {
          result.push(...rowData);
        }
        return result;
      }, []);

      const newArr =
      flattenedArray &&
      flattenedArray?.length > 0 &&
      flattenedArray?.reduce((result, row) => {
        // Add speciality to the result array
        result.push([
          moment(row?.create_date).format('DD-MM-YYYY'),
          `${row?.first_name} ${row?.middle_name} ${row?.family_name}`,
          row?.patient_mrn,
          row?.iqama_id_no,
          row?.country_name,
          row?.practitioner_name,
          row?.speciality_name,
          getPkgCode(row)?.codeString,
          getPkgCode(row)?.descString,
          row?.status,
          row?.grand_total,
          getText(row).tax,
          getText(row).taxE,
          getText(row).pkgPriceWithoutTax,
          row?.paid_total,
          row?.pending_total,
          withOutTaxCalc(row).availed_amt,
          withTaxCalc(row).availed_amt,
          withOutTaxCalc(row).balance_amt,
          withTaxCalc(row).balance_amt,
          row?.pending_total,
          row?.quantity,
          getText(row).grossAmount,
          getText(row).discountAmount,
          getText(row).availed_amt,
          row?.consumed_qty,
          withTaxCalc(row).balance_amt,
          parseFloat(row?.quantity) - parseFloat(row?.consumed_qty),
          row?.pending_total,
          getServiceCode(row)?.codeString,
          getServiceCode(row)?.descString,
          row?.paid_total,
          getPaymentMethods(row)?.methodString,
          getPaymentMethods(row)?.transIDString,
        ]);

        return result;
      }, []);

      await handleDownloadXLSX(
        [
          [
            'From Date',
            'Patient Name',
            'Patient MRN',
            'NID or Iqama ID',
            'Nationality',
            'Healthcare Practitioner',
            'Department',
            'Package Code',
            'Description',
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
            'Discount Amount',
            'Availed Amount',
            'Availed Sessions',
            'Balance Amount',
            'Balance Sessions',
            'Healthcare Package Assignment: Balance Amount',
            'Service Code',
            'Description',
            'Healthcare Package Assignment: Paid Amount',
            'Mode Of Payment',
            'Cheque/Reference No',
          ],
          ...(newArr || []),
        ],
        'AppointmentSummaryList'
      );
    } catch (error) {
      console.error('Error fetching data:', error);
    }


    // await handleDownloadXLSX(
    //   [
    //     [
    //       'From Date',
    //       'Patient Name',
    //       'Patient MRN',
    //       'NID or Iqama ID',
    //       'Nationality',
    //       'Healthcare Practitioner',
    //       'Department',
    //       'Package Code',
    //       'Description',
    //       'Status',
    //       'Package price with Tax',
    //       'Tax',
    //       'Tax Exemption',
    //       'Package Price without Tax',
    //       'Paid Amount',
    //       'OutStanding Amount',
    //       'Availed Amount without Tax',
    //       'Availed Amount with Tax',
    //       'Package Balance Amount without tax',
    //       'Package Balance Amount with tax',
    //       'Patient Balance',
    //       'Sessions',
    //       'Session Amount',
    //       'Discount Amount',
    //       'Availed Amount',
    //       'Availed Sessions',
    //       'Balance Amount',
    //       'Balance Sessions',
    //       'Healthcare Package Assignment: Balance Amount',
    //       'Service Code',
    //       'Description',
    //       'Healthcare Package Assignment: Paid Amount',
    //       'Mode Of Payment',
    //       'Cheque/Reference No',
    //     ],
    //     ...(flattenedArray || []),
    //   ],
    //   'AppointmentSummaryList'
    // );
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
          renderInput={(params) => <TextField focused {...params} label={t('Business Unites')} placeholder="Choose" />}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <Autocomplete
          sx={insuranceStyle}
          size="small"
          options={doctors}
          onChange={(_, newValue) => handleStaffId(newValue)}
          getOptionLabel={(option) => option?.name || ''}
          renderInput={(params) => <TextField focused {...params} label={t('Doctors')} placeholder="Choose" />}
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
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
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
      {/* menu */}
      {show && (
        <DropDown ddlist={[]} control={show} setcontrol={setShow}>
          <MenuItem>Export as pdf</MenuItem>
          <MenuItem onClick={() => downloadExcel()}>Export as excel</MenuItem>
        </DropDown>
      )}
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
