import { Autocomplete, Box, Grid, IconButton, MenuItem, TextField } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { getDateFormate, getToday } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
import MuiTextField from 'src/components/form/MuiTextField';
import {
  GetReportBUApi,
  GetDoctorsBUApi,
  GetPackageAssignment,
  ExportPackageAssignment,
} from 'src/features/reports/config/ReportsApi';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import moment from 'moment';
import { handlePkgRptData } from 'src/features/reports/config/ReportsSlice';
import PatientPackagesTable from './PatientPackagesTable';
import { useParams } from 'react-router-dom';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { pWrapper } from '../AddUpdatePatient';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const PatientPackages = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const fetchRef = useRef(false);

  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      search: '',
      business_unit_id: '',
      order_number: '',
      staff_id: '',
      patient_id: '',
      start_date: '',
      end_date: '',
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { reportBUList, packageAssignmentList } = useSelector((state) => state.ReportsSlice);

  const pkgRef = useRef(null);
  // console.log({ packageAssignmentList });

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
    patient_id: id,
    start_date: getDateFormate(watch('start_date')) || '',
    end_date: getDateFormate(watch('end_date')) || '',
  };

  const fetchList = () => {
    setLoading(true);

    body.business_unit_id = watch('business_unit_id').id || '';
    body.patient_id = id;
    body.staff_id = watch('staff_id').id || '';
    body.start_date = getDateFormate(watch('start_date')) || '';
    body.end_date = getDateFormate(watch('end_date')) || '';
    body.order_number = watch('order_number') || '';

    dispatch(GetPackageAssignment(body))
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

    if (userData?.id) {
      dispatch(GetReportBUApi(userData?.id)).then(() => {
        fetchList();
      });
    }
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
      currentBatch.push(i);
      if (currentBatch.length === batchSize || i === totalRecords) {
        recordsArray.push(currentBatch);
        currentBatch = [];
      }
    }
    const fetchPromises = recordsArray.map((batch, index) => {
      const body = {
        search: watch('search'),
        business_unit_id: watch('business_unit_id').id || '',
        staff_id: watch('staff_id').id || '',
        patient_id: id,
        start_date: getDateFormate(watch('start_date')),
        end_date: getDateFormate(watch('end_date')),
        order_number: watch('order_number'),
        start_point: index, // Adjust this according to your API
        limit: 500,
      };

      return dispatch(ExportPackageAssignment(body))
        .unwrap()
        .then(({ data }) => {
          const newArr = handlePkgRptData(data?.data);
          return newArr;
        });
    });
    try {
      const fetchArr = await Promise.all(fetchPromises);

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
          result.push([
            moment(row?.create_date).format('DD-MM-YYYY'),
            `${row?.first_name} ${row?.middle_name} ${row?.family_name}`,
            row?.patient_mrn,
            row?.iqama_id_no,
            row?.country_name,
            row?.practitioner_name,
            row?.speciality_name,
            row?.pkgCodeStr,
            row?.pkgOtherCodeStr,
            row?.pkgDescStr,
            row?.srvCodeStr,
            row?.srvDescStr,
            row?.quantity,
            row?.grossAmount,
            row?.discountAmount,
            row?.pkgPriceWithoutTax,
            row?.tax,
            row?.taxE,
            row?.grand_total,
            parseFloat(row?.consumed_qty) - parseFloat(row?.credit_note_qty) || 0,
            row?.availed_amt,
            row?.availed_amt_without_tax,
            row?.availed_amt,
            parseFloat(row?.quantity || 0) - row?.availed_sess,
            row?.balance_amt,
            row?.balance_amt,
            row?.balance_amt_without_tax,
            row?.paid_total,
            row?.receiptTotal,
            row?.pending_total,
            row?.patient_balance,
            row?.methodString,
            row?.transIDString,
            row?.status,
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
            'Other Code',
            'Description',
            'Service Code',
            'Description',
            'Sessions',
            'Session Amount',
            'Discount Amount',
            'Package Price Without Tax',
            'Tax',
            'Tax Exemption',
            'Package Price With Tax',
            'Availed Sessions',
            'Availed Amount',
            'Availed Amount Without Tax',
            'Availed Amount With Tax',
            'Balance Sessions',
            'Balance Amount',
            'Package Balance Amount Without Tax',
            'Package Balance Amount With Tax',
            'Paid Amount',
            'Patient Receipt Amount',
            'OutStanding Amount',
            'Patient Balance',
            'Mode Of Payment',
            'Cheque/Reference No',
            'Status',
          ],
          ...(newArr || []),
        ],
        'PackageAssignmentReport'
      );
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    if (!pkgRef.current) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission behavior
        fetchList();
      }
    };

    const inputElement = pkgRef.current;
    inputElement.addEventListener('keydown', handleKeyDown);

    return () => {
      inputElement.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filters = (
    <Grid
      container
      spacing={2}
      component="form"
      noValidate
      ref={pkgRef}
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
      <Grid item xs={12} md={3}>
        <CustomDatePicker
          label={t('start_date')}
          selected={watch('start_date')}
          // maxDate={searchApptFilterObj?.end_date}
          onChange={(date) => setValue('start_date', date)}
        />
      </Grid>

      <Grid item xs={12} md={3}>
        <CustomDatePicker
          label={t('end_date')}
          selected={watch('end_date')}
          // minDate={searchApptFilterObj?.start_date}
          onChange={(date) => setValue('end_date', date)}
        />
      </Grid>
      <Grid item xs={12} md={2}>
        <MuiSubmitBtn text={t('filter')} marginLeft="0" />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={pWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle></HeadTitle>
              <Wrapper>
                <IconButton onClick={(event) => setShow(event.currentTarget)}>
                  <MoreVertIcon />
                </IconButton>
              </Wrapper>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12}>
            {filters}
          </Grid>
          <Grid item xs={12}>
            <PatientPackagesTable
              tableData={packageAssignmentList?.data}
              loading={loading}
              totalRows={totalRows}
              handlePerRowsChange={handlePerRowsChange}
              handlePageChange={handlePageChange}
            />
          </Grid>
        </Grid>
      </Box>
      {show && (
        <DropDown ddlist={[]} control={show} setcontrol={setShow}>
          <MenuItem disabled>Export as pdf</MenuItem>
          <MenuItem onClick={() => downloadExcel()}>Export as excel</MenuItem>
        </DropDown>
      )}
    </>
  );
};

export default PatientPackages;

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
