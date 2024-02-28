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
import React, { useEffect, useRef, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { getDateFormate, getToday } from 'src/constants/helper';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import {
  GetDailyCashSummary,
  GetDoctorsBUApi,
  GetPaymentsBUApi,
  GetReportBUApi,
  GetReportReceptionistUsers,
} from '../../../config/ReportsApi';
import { handleCashReportTotal, handleSelectedReceptionist } from '../../../config/ReportsSlice';
import DropDown from 'src/components/ui/DropDown';
import CashCollectionRptTable from './CashCollectionRptTable';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import CashTableFooter from './CashTableFooter';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import moment from 'moment';

const CashCollectionReport = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: '',
      staff_id: '',
      payment_type: '',
      start_point: 0,
      limit: 10,
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const {
    reportBUList,
    reportReceptionistUsersList,
    selectedReceptionist,
    dailyCashSummaryList,
    dailyCashSummaryTotalObj,
  } = useSelector((state) => state.ReportsSlice);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [doctors, setDoctors] = useState([]);
  const [payments, setPayments] = useState([]);
  const [displayData, setDisplayData] = useState([]);

  const body = {
    business_unit_id: watch('business_unit_id')?.id || '',
    staff_id: watch('staff_id')?.id || '',
    userIds: [],
    // start_point: 0,
    // limit: rowsPerPage,
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
  };

  const fetchList = () => {
    setLoading(true);
    var arr1 = [];
    selectedReceptionist?.map((item) => {
      arr1.push(item?.id);
    });
    body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
    body.staff_id = '';
    body.userIds = arr1;
    // body.limit = rowsPerPage;
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));

    dispatch(GetDailyCashSummary(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (userData?.id) {
      setLoading(true);

      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buId = data[0]?.id;
          setValue('business_unit_id', data[0]);
          dispatch(GetReportReceptionistUsers(buId));

          const body = {
            business_unit_id: buId,
            staff_id: watch('staff_id')?.id || '',
            userIds: [],
            start_point: 0,
            limit: 10,
            start_date: getDateFormate(getToday()),
            end_date: getDateFormate(getToday()),
          };
          dispatch(GetDailyCashSummary(body))
            .unwrap()
            .then(({ data }) => {
              setTotalRows(data?.total_rows);
              setLoading(false);
            });
        });
    }
    dispatch(GetDoctorsBUApi(userData?.default_login_business_unit_id))
      .unwrap()
      .then(({ data }) => {
        setDoctors(data?.data || []);
      });
    dispatch(GetPaymentsBUApi(userData?.default_login_business_unit_id))
      .unwrap()
      .then(({ data }) => {
        setPayments(data?.data || []);
      });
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

  const downloadExcel = async () => {
    // Flatten the array
    const getSection = (row) => {
      let section = '';
      if (row.section === 'Invoice') {
        section = row?.receipt_invoice.map((v) => `INV-${v?.invoice_number || '-'}`).join(', ');
      } else {
        section = row?.service_order.map((v) => `SO-${v?.order_number || '-'}`).join(', ');
      }
      return section;
    };

    const getRcptAmount = (row) => {
      const amount = row?.payment_method.reduce((sum, v) => sum + v.amount, 0);
      return amount || '-';
    };

    const getPmntMethod = (row) => {
      const method = row?.payment_method.map((v) => v.payment_method).join(', ');
      return method || '-';
    };

    const getPmntRefNo = (row) => {
      const tId = row?.payment_method.map((v) => v.payment_transaction_id || '-').join(', ');
      return tId;
    };

    const flattenedArray =
      displayData &&
      displayData?.length > 0 &&
      displayData?.reduce((result, row) => {
        // Add speciality to the result array
        result.push([
          row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-',
          getSection(row) || '-',
          row?.receipt_number || '-',
          row?.business_unit_name || '-',
          row?.patient_mrn || '-',
          `${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`,
          row?.iqama_id_no || '-',
          row?.doctor || '-',
          row?.receipt_type || '-',
          getRcptAmount(row) || '-',
          getPmntMethod(row) || '-',
          getPmntRefNo(row) || '-',
          row?.created_by,
        ]);

        return result;
      }, []);

    flattenedArray.push([]);

    Object?.keys(dailyCashSummaryTotalObj)?.map((key, index) => {
      flattenedArray.push(['', '', '', '', '', '', '', '', '', '', '', `${key} Total`, dailyCashSummaryTotalObj[key]]);
    });

    await handleDownloadXLSX(
      [
        [
          'Date',
          'Section',
          'Receipt Number',
          'Branch',
          'Patient MRN',
          'Patient Name',
          'Patient ID',
          'Practitioner',
          'Receipt Type',
          'Receipt Amount',
          'Payment Method',
          'Payment Reference Number',
          'Create By',
        ],
        ...(flattenedArray || []),
      ],
      'CashCollectionSummary'
    );
  };

  useEffect(() => {
    setDisplayData(dailyCashSummaryList?.data);
  }, [dailyCashSummaryList?.data]);

  // useEffect(() => {
  //   const newArr = dailyCashSummaryList?.data?.filter((item) => {
  //     const isStaff =
  //       !watch('staff_id') ||
  //       (watch('staff_id').name && watch('staff_id').name.toLowerCase() === item.doctor.toLowerCase());

  //     const isPaymentType =
  //       !watch('payment_type') ||
  //       (watch('payment_type').type &&
  //         item?.payment_method.some(
  //           (item) => watch('payment_type').type.toLowerCase() === item?.payment_method.toLowerCase()
  //         ));

  //     return isStaff && isPaymentType;
  //   });

  //   setDisplayData(newArr);
  // }, [watch('staff_id'), watch('payment_type')]);

  const handleDoctorChange = (newValue) => {
    setValue('staff_id', newValue);
    if (!newValue) {
      setDisplayData(dailyCashSummaryList?.data || []);
    } else {
      const newArr = dailyCashSummaryList?.data.filter((item) => item.doctor === newValue?.name);
      setDisplayData(newArr || []);
    }
  };

  const handlePaymentMode = (newValue) => {
    setValue('payment_type', newValue);
    if (!newValue) {
      setDisplayData(dailyCashSummaryList?.data || []);
    } else {
      // Use filter directly with the condition
      const newArr = [];
      dailyCashSummaryList?.data.map((item) => {
        var findMode = item?.payment_method?.find((j) => j?.payment_method?.toString() === newValue?.mode?.toString());
        if (findMode) {
          var filterArr = item?.payment_method?.filter(
            (z) => z?.payment_method?.toString() === newValue?.mode?.toString()
          );
          newArr.push({ ...item, payment_method: filterArr });
        }
      });
      dispatch(
        handleCashReportTotal({
          check: 'total',
          arr: newArr,
        })
      );
      setDisplayData(newArr || []);
    }
  };

  const handleUserChange = (newValue) => {
    dispatch(handleSelectedReceptionist(newValue));
    if (newValue?.length > 0) {
      const newArr = dailyCashSummaryList?.data.filter((item) =>
        newValue?.find(({ id }) => item?.created_by_id === id)
      );
      setDisplayData(newArr || []);
    } else {
      setDisplayData(dailyCashSummaryList?.data);
    }
  };

  const filters = (
    <Grid
      container
      spacing={2}
      marginTop
      component="form"
      noValidate
      // onSubmit={handleSubmit((data) => handleFilters(data))}
    >
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Branch')}
          disableClearable={true}
          list={reportBUList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
          changehandler={(newValue) => {
            dispatch(handleSelectedReceptionist([]));
            dispatch(GetReportReceptionistUsers(newValue?.id));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="staff_id"
          label={t('Doctor')}
          list={doctors}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => handleDoctorChange(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="payment_type"
          label={t('Payment Mode')}
          list={payments}
          getOptionLabel={(option) => option?.mode || ''}
          changehandler={(newValue) => handlePaymentMode(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={1}
          size="small"
          options={reportReceptionistUsersList}
          disableCloseOnSelect={true}
          value={selectedReceptionist}
          onChange={(_, newValue) => handleUserChange(newValue)}
          getOptionLabel={(option) => option?.name}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => <TextField focused {...params} label={t('User')} placeholder="Select multiple.." />}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <MuiDatePicker
          name="start_date"
          label={t('Start date')}
          maxDate={watch('end_date')}
          inputFormat="dd-MM-yyyy"
          handleChange={() => fetchList()}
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
          handleChange={() => fetchList()}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      {/* <Grid item xs={12} md={2}>
        <MuiSubmitBtn marginLeft="0" text={t('filter')} />
      </Grid> */}
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Cash Collection Summary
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
        <CashCollectionRptTable
          tableData={displayData}
          filters={filters}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
        <CashTableFooter />
      </Box>
    </>
  );
};

export default CashCollectionReport;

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

{
  /* <Autocomplete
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
        /> */
}
