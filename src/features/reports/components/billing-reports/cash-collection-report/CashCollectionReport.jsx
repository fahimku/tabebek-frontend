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
import React, { useCallback, useEffect, useRef, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { getDateFormate, getToday } from 'src/constants/helper';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import {
  GetDailyCashSummary,
  GetDoctorsBUApi,
  GetPaymentsBUApi,
  GetReportBUApi,
  GetReportReceptionistUsers,
} from '../../../config/ReportsApi';
import { handleSelectedReceptionist } from '../../../config/ReportsSlice';
import DropDown from 'src/components/ui/DropDown';
import CashCollectionRptTable, { formatInvoiceOrServiceOrder } from './CashCollectionRptTable';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import CashTableFooter from './CashTableFooter';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import moment from 'moment';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { GetApptServiceType } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';
import MultiSelectDropDown from 'src/components/ui/MuiMultiSelect';

const CashCollectionReport = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { handleSubmit, control, watch, setValue } = useForm({
    defaultValues: {
      business_unit_id: '',
      staff_id: '',
      payment_mode_id: '',
      patient_id: '',
      service_type: '',
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const {
    reportBUList,
    reportReceptionistUsersList,
    selectedReceptionist,
    dailyCashSummaryList,
    dailyCashSummaryTotalObj,
  } = useSelector((state) => state.ReportsSlice);
  const { apptServiceTypeList } = useSelector((state) => state.AddUpdateApptSlice);
  const buID = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0]?.id : '';

  const [show, setShow] = useState(false);
  const [page1, setPage1] = useState(0);
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [payments, setPayments] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [selectedStatus, setSelectedStatus] = useState([])
  const [selectedServiceType, setSelectedServiceType] = useState([]);

  const body = {
    business_unit_id: watch('business_unit_id')?.id || '',
    staff_id: watch('staff_id') || '',
    userIds: [],
    patient_id: watch('patient_id') || '',
    status: '',
    payment_mode_id: '',
    service_type: watch("service_type")||"",
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
    start_point: page1,
    limit: rowsPerPage,
  };

  const fetchList = (page, rPage) => {
    setLoading(true);
    const sDate = watch('start_date') ? getDateFormate(watch('start_date')) : '';
    const eDate = watch('end_date') ? getDateFormate(watch('end_date')) : '';
    var arr1 = [];
    selectedReceptionist?.map((item) => {
      arr1.push(item?.id);
    });
    body.business_unit_id = watch('business_unit_id')?.id || '';
    body.staff_id = watch('staff_id') || '';
    body.userIds = arr1 || [];
    body.patient_id = watch('patient_id') || '';
    body.status = watch('status') === 'All' ? '' : watch('status') === 'Completed' ? 'Approved' : watch('status') || '';
    body.payment_mode_id = watch('payment_mode_id')?.id || '';
    body.service_type = watch('service_type') || '';
    body.start_date = sDate || '';
    body.end_date = eDate || '';
    body.start_point = page || '';
    body.limit = rPage || '';

    dispatch(GetDailyCashSummary(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  // console.log(watch("staff_id"))

  useEffect(() => {
    dispatch(GetApptServiceType());

    if (!watch('status')) {
      setValue('status', 'All');
    }
    // if (!watch('service_type')) {
    //   setValue('service_type', 'Choose');
    // }

    if (fetchRef.current) return;
    fetchRef.current = true;
    if (userData?.id) {
      setLoading(true);

      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buId = data?.length > 0 ? data[0]?.id : '';
          setValue('business_unit_id', buId && data[0]);
          dispatch(GetReportReceptionistUsers(buId));
          body.business_unit_id = buId;
          dispatch(GetDailyCashSummary(body))
            .unwrap()
            .then(({ data }) => {
              setTotalRows(data?.total_rows);
              setLoading(false);
            });
        });
    }
  }, [page1, rowsPerPage]);

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
  };

  const handleOpenPaymentMethod = () => {
    if (payments?.length === 0) {
      dispatch(GetPaymentsBUApi(buID))
        .unwrap()
        .then(({ data }) => {
          setPayments(data?.data || []);
        });
    }
  };

  const handleOpenDoctors = () => {
    if (doctors?.length === 0) {
      dispatch(GetDoctorsBUApi(buID))
        .unwrap()
        .then(({ data }) => {
          setDoctors(data?.data || []);
        });
    }
  };

  const handleUserChange = (newValue) => {
    dispatch(handleSelectedReceptionist(newValue));
  };

  const handleFilters = () => {
    fetchList(0, 10);
  };

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList(page - 1, rowsPerPage);
  }, []);

  const handlePerRowsChange = (newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList(0, newPerPage);
    setRowsPerPage(newPerPage);
  };

  const downloadExcel = async () => {
    const sDate = watch('start_date') ? getDateFormate(watch('start_date')) : null;
    const eDate = watch('end_date') ? getDateFormate(watch('end_date')) : null;
    var arr1 = [];
    selectedReceptionist?.map((item) => {
      arr1.push(item?.id);
    });
    const getSection = (row) => {
      if (row?.section === 'Invoice') {
        return formatInvoiceOrServiceOrder(row?.receipt_invoice, 'INV');
      } else {
        return formatInvoiceOrServiceOrder(row?.service_order, 'SO');
      }
    };

    const body = {
      business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
      staff_id: watch('staff_id') || '',
      userIds: arr1,
      patient_id: watch('patient_id') || '',
      status: watch('status') === 'All' ? '' : watch('status') === 'Completed' ? 'Approved' : watch('status') || '',
      payment_mode_id: watch('payment_mode_id')?.id || '',
      service_type: watch('service_type')|| '',
      start_date: sDate,
      end_date: eDate,
      start_point: 0,
      limit: 10000000,
    };
    dispatch(GetDailyCashSummary(body))
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array
        var flattenedArray = [];
        if (data?.data?.length > 0) {
          flattenedArray = data?.data?.reduce((result, row) => {
            var vatAmt = 0;
            if (row?.patient_information?.country_id !== 191) {
              vatAmt = (row?.amount / 100) * 15;
            }
            var beforeVatAmt = (row?.amount - vatAmt).toFixed(2);
            var staticArr1 = [
              `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''}`,
              row?.patient_information?.iqama_id_no || '-',
              row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-',
              row?.patient_information?.country_information?.name || '',
              getSection(row) || '-',
              row?.receipt_number || '-',
              row?.business_unit_name || '-',
              row?.practitioners?.map((i) => i?.staff_information?.name)?.toString() || '-',
              row?.service_type || '',
              beforeVatAmt || 0,
              vatAmt.toFixed(2) || 0,
              row?.amount || '-',
              (row?.mode ? row?.mode : row?.payment_method || '') || '',
              row?.payment_transaction_id || '',
              row?.receipt_status || '',
              row?.created_by || '',
            ];
            result.push([...staticArr1]);
            return result;
          }, []);
        }

        flattenedArray?.push([]);

        dailyCashSummaryTotalObj?.map((item) =>
          flattenedArray?.push(['', '', '', '', '', '', '', '', '', '', '', '', '', item?.mode, item?.amount])
        );
        var mainTitles = [
          'Patient',
          'Patient ID',
          'Date',
          'Nationality',
          'Section',
          'Receipt No.',
          'Branch',
          'Practitioner',
          'Service Type',
          'Before Vat Amt.',
          'Vat Amt.',
          'Receipt Amount',
          'payment method',
          'Payment Ref. No.',
          'Status',
          'Create By',
        ];

        await handleDownloadXLSX([mainTitles, ...(flattenedArray || [])], 'CashCollectionSummary');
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
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('branch')}
          disableClearable={true}
          list={reportBUList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name || ''}
          changehandler={(newValue) => {
            dispatch(handleSelectedReceptionist([]));
            dispatch(GetReportReceptionistUsers(newValue?.id));
          }}
          control={control}
          rules={{
            required: false,
          }}
          placeholder={t('choose')}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>

      <Grid item xs={12} sm={6} md={3} xl={2}>
        {/* <MuiAutoComplete
          name="staff_id"
          label={t('practitioner')}
          list={doctors}
          getOptionLabel={(option) => option?.name || ''}
          // changehandler={(newValue) => handleDoctorChange(newValue)}
          onOpen={() => handleOpenDoctors()}
          control={control}
          rules={{
            required: false,
          }}
          placeholder={t('choose')}
        /> */}
        <MultiSelectDropDown
          name="staff_id"
          label={t("practitioner")}
          placeholder={"select multiple practitoner"}
          hideAfter={3}
          options={doctors && doctors.length > 0 ? doctors.map(({ name }) => name) : []}
          selected={selectedStatus.map(({ name }) => name) || []}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          getOptionLabel={(option) => option || ""}
          control={control}
          onOpen={() => handleOpenDoctors()}
          setSelected={(value) => {
            // Find selected doctors by name
            const selectedDoctors = doctors.filter((doctor) => value.includes(doctor.name));

            // Extract the corresponding IDs
            const selectedDoctorIds = selectedDoctors.map((doctor) => doctor.id);

            setSelectedStatus(selectedDoctors);

            setValue("staff_id", selectedDoctorIds);
          }}
          optionLabel={"name"}
          rules={{
            required: false,
          }}
        />

      </Grid>

      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiAutoComplete
          name="payment_mode_id"
          label={t('payment_mode')}
          list={payments}
          getOptionLabel={(option) => option?.mode || ''}
          // changehandler={(newValue) => handlePaymentMode(newValue)}
          onOpen={() => handleOpenPaymentMethod()}
          control={control}
          rules={{
            required: false,
          }}
          placeholder={t('choose')}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3} xl={2}>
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
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option?.name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => (
            <TextField focused {...params} label={t('user')} placeholder={t('select_multiple')} />
          )}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiAutoComplete
          name="status"
          label={t('status')}
          list={paymentStatusList}
          getOptionLabel={(option) => option || ''}
          // changehandler={(newValue) => handlePaymentMode(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        {/* <MuiAutoComplete
          label={t('service_type')}
          name="service_type"
          value={watch('service_type')?.id}
          list={apptServiceTypeList}
          getOptionLabel={(option) => option?.name || ''}
          control={control}
          rules={{
            required: false,
          }}
        /> */}
        <MultiSelectDropDown 
          name="service_type"
          label={t('Service Type')}
          placeholder="Choose multiple"
          hideAfter={3}
          options={
            apptServiceTypeList && apptServiceTypeList?.length > 0 ? apptServiceTypeList?.map(({ name }) => name) : []
          }
          selected={selectedServiceType.map(({ name }) => name || '') || []}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          getOptionLabel={(option) => option || ''}
          control={control}
          
          setSelected={(value) => {
            const updateStatus = apptServiceTypeList.filter((appt) => value?.includes(appt.name));
            setSelectedServiceType(updateStatus);
            setValue('service_type', updateStatus?.map((item) => item.id));
          }}
          optionLabel={'name'}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={watch('start_date')}
          onChange={(newValue) => setValue('start_date', newValue)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={watch('end_date')}
          onChange={(newValue) => setValue('end_date', newValue)}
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
            {t('cash_collection_summary')}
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
        <CashCollectionRptTable
          tableData={dailyCashSummaryList?.data}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
          loading={loading}
        />
        <CashTableFooter />
      </Box>
    </>
  );
};

export default CashCollectionReport;

const paymentStatusList = ['All', 'Draft', 'Approved', 'Cancelled'];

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
