import { Box, CircularProgress, Grid, IconButton, MenuItem } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  GetPatientClinicReport,
  GetPatientClinicalExcel,
  GetReportBUApi,
  GetReportStaff,
  GetReportStaffSp,
  getPatientRegisterUser,
} from '../../../config/ReportsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { getDateFormate } from 'src/constants/helper';
import { handleFiltersPatientClinicNotes } from '../../../config/ReportsSlice';
import DropDown from 'src/components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import DatePicker from 'react-datepicker';
import SearchInvoicePatient from 'src/features/billing-new/components/SearchInvoicePatient';
import PatientClinicNoteReportTable from './PatientClinicNoteReportTable';
import moment from 'moment';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';

const PatientClinicNoteReport = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: '',
      patient_id: null,
      staff_id: null,
      speciality_id: '',
      sub_specialty_id: [],
      created_by_id: '',
      start_date: new Date(),
      end_date: new Date(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUList, reportStaffSpList, reportStaffList, patientClinicReportList, filtersPatientClinicNotes } =
    useSelector((state) => state.ReportsSlice);
  //   console.log(patientClinicReportList);

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [show, setShow] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(false);
  const [buloading, setBuLoading] = useState(false);
  const [docLoading, setDocLoading] = useState(false);
  const [spLoading, setSpLoading] = useState(false);
  const [createdLoading, setCreatedSpLoading] = useState(false);
  const [createdByList, setCreatedByList] = useState([]);

  useEffect(() => {
    setValue('business_unit_id', filtersPatientClinicNotes?.business_unit_id);
    setValue('patient_id', filtersPatientClinicNotes?.patient_id);
    setValue('staff_id', filtersPatientClinicNotes?.staff_id);
    setValue('speciality_id', filtersPatientClinicNotes?.speciality_id);
    setValue('created_by_id', filtersPatientClinicNotes?.created_by_id);
    setValue('start_date', filtersPatientClinicNotes?.start_date);
    setValue('end_date', filtersPatientClinicNotes?.end_date);
  }, []);

  const handleValueChange = (args) => {
    dispatch(handleFiltersPatientClinicNotes(args));
  };

  const body = {
    business_unit_id: watch('business_unit_id')?.id || '',
    sub_specialty_id: [],
    patient_id: watch('patient_id')?.id,
    staff_id: watch('staff_id')?.id,
    created_by_id: watch('created_by_id'),
    start_date: getDateFormate(watch('start_date')) || '',
    end_date: getDateFormate(watch('end_date')) || '',
    start_point: 0,
    limit: rowsPerPage,
  };

  const fetchList = () => {
    setLoading(true);
    var arr = [];
    watch('speciality_id')?.sub_specialities?.map((i) => {
      arr.push(i?.id);
    });
    body.business_unit_id = 77 || null;
    body.sub_specialty_id = arr || [];
    body.patient_id = watch('patient_id')?.id || '';
    body.staff_id = watch('staff_id')?.id || '';
    body.created_by_id = watch('created_by_id')?.id || '';
    body.start_date = getDateFormate(watch('start_date')) || '';
    body.end_date = getDateFormate(watch('end_date')) || '';

    dispatch(GetPatientClinicReport(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  const handleOpenBU = () => {
    if (reportBUList?.length === 0) {
      setBuLoading(true);
      dispatch(GetReportBUApi(userData?.id)).then(() => {
        setBuLoading(false);
      });
    }
  };

  const handlePatientName = (newValue) => {
    handleValueChange({ check: 'patient_id', value: newValue });
    setValue('patient_id', newValue || '');
  };

  const handleStaffOpen = () => {
    setDocLoading(true);
    if (reportStaffList?.length === 0) {
      dispatch(GetReportStaff())
        .unwrap()
        .then(() => {
          setDocLoading(false);
        });
    }
  };

  const handleStaffChange = (newValue) => {
    handleValueChange({ check: 'staff_id', value: newValue });
    if (newValue) {
      setSpLoading(true);
      dispatch(
        GetReportStaffSp({
          date: '',
          practitioner_id: newValue?.id,
          allow_multiple_appointments: newValue?.allow_multiple_appointments,
        })
      )
        .unwrap()
        .then(({ data }) => {
          setSpLoading(false);
          if (data?.success) {
            setValue('speciality_id', data?.data[0]);
          }
        });
    } else {
      setValue('speciality_id', '');
    }
  };

  const handleSpChange = (newValue) => {
    handleValueChange({ check: 'speciality_id', value: newValue });
  };

  const handleCreatedByOpen = () => {
    if (createdByList?.length === 0) {
      setCreatedSpLoading(true);
      dispatch(getPatientRegisterUser())
        .unwrap()
        .then(({ data }) => {
          setCreatedSpLoading(false);
          if (data?.success) {
            setCreatedByList(data?.data);
          }
        });
    }
  };

  const handleCreatedByChange = (newValue) => {
    handleValueChange({ check: 'created_by_id', value: newValue });
  };

  const handleStartDate = (newValue) => {
    setValue('start_date', newValue);
  };

  const handleEndDate = (newValue) => {
    setValue('end_date', newValue);
  };

  const handlePageChange = (page) => {
    body.start_point = page - 1;
    fetchList();
  };

  const handlePerRowsChange = (newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  };

  const handleFilters = (data) => {
    setRowsPerPage(10);
    setLoading(true);
    var arr = [];
    watch('speciality_id')?.sub_specialities?.map((i) => {
      arr.push(i?.id);
    });
    body.business_unit_id = watch('business_unit_id')?.id || null;
    body.sub_specialty_id = arr || [];
    body.patient_id = watch('patient_id')?.id || '';
    body.staff_id = watch('staff_id')?.id || '';
    body.created_by_id = watch('created_by_id')?.id || '';
    body.start_date = getDateFormate(watch('start_date')) || '';
    body.end_date = getDateFormate(watch('end_date')) || '';
    body.limit = 10;

    dispatch(GetPatientClinicReport(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  const filters = (
    <Grid
      container
      spacing={2}
      component="form"
      marginTop
      noValidate
      onSubmit={handleSubmit((data) => handleFilters(data))}
    >
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Branch')}
          disableClearable={true}
          list={reportBUList}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => {
            handleValueChange({ check: 'business_unit_id', value: newValue });
          }}
          endIcon={buloading && <CircularProgress color="inherit" size={20} />}
          onOpen={() => handleOpenBU()}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} isClear={false} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="staff_id"
          label={t('Practitioner')}
          list={reportStaffList || []}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => handleStaffChange(newValue)}
          endIcon={docLoading && <CircularProgress color="inherit" size={20} />}
          onOpen={() => handleStaffOpen()}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="speciality_id"
          label={t('Speciality')}
          disabled={!watch('staff_id')?.id}
          list={reportStaffSpList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.speciality_name || ''}
          changehandler={(newValue) => handleSpChange(newValue)}
          endIcon={spLoading && <CircularProgress color="inherit" size={20} />}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="created_by_id"
          label={t('Created By')}
          list={createdByList || []}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => handleCreatedByChange(newValue)}
          endIcon={createdLoading && <CircularProgress color="inherit" size={20} />}
          onOpen={() => handleCreatedByOpen()}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker label="Start Date">
          <DatePicker
            selected={watch('start_date')}
            onChange={(date) => handleStartDate(date)}
            className="custom-date-picker"
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            isClearable
          />
        </CustomDatePicker>
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker label="End Date">
          <DatePicker
            selected={watch('end_date')}
            onChange={(date) => handleEndDate(date)}
            className="custom-date-picker"
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            isClearable
          />
        </CustomDatePicker>
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSubmitBtn marginLeft="0px" text={t('filter')} />
      </Grid>
    </Grid>
  );

  const downloadExcel = async () => {
    var arr = [];
    watch('speciality_id')?.sub_specialities?.map((i) => {
      arr.push(i?.id);
    });
    var docId = watch('staff_id')?.id ? [watch('staff_id')?.id] : [];

    const exlBody = {
      business_unit_id: watch('business_unit_id')?.id || '',
      speciality_id: watch('speciality_id')?.id || '',
      sub_specialty_id: arr || [],
      patient_id: watch('patient_id')?.id || '',
      staff_id: docId || [],
      created_by_id: watch('created_by_id')?.id || '',
      start_date: getDateFormate(watch('start_date')) || '',
      end_date: getDateFormate(watch('end_date')) || '',
      start_point: 0,
      limit: 1000000,
    };

    dispatch(GetPatientClinicalExcel(exlBody))
      .unwrap()
      .then(async ({ data }) => {
        if (data?.success) {
          // Flatten the array
          var flattenedArray =
            data?.data &&
            data?.data?.length > 0 &&
            data?.data?.reduce((result, row) => {
              result.push([
                row?.appointment_date ? moment(row?.appointment_date).format('DD-MM-YYYY') : '-',
                row?.patient_mrn || '-',
                `${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`,
                row?.gender || '-',
                row?.iqama_id_no || '-',
                row?.doctor_name || '-',
                row?.speciality || '-',
                row?.appointment_id || '-',
                row?.diagnosis || '-',
                row?.chiefcomplaint || '-',
                (row?.template_note?.length !== 0 ? 'Yes' : 'No') || '-',
                row?.created_by || '-',
              ]);
              return result;
            }, []);

          var titles = [
            'Visit Date',
            'Patient MRN',
            'Patient Name',
            'Gender',
            'Patient ID',
            'Practitioner Name',
            'Speciality',
            'Appointment No.',
            'Diagonosis',
            'Chief Complaints',
            'Clinic Notes',
            'Created By',
          ];

          await handleDownloadXLSX([titles, ...(flattenedArray || [])], 'PatientClinicalnotesSummary');
        }
      });
  };

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Patient Clinic Note Summary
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
        <Box
          sx={{
            my: '1rem',
          }}
        >
          {filters}
        </Box>
        <PatientClinicNoteReportTable
          tableData={patientClinicReportList?.data}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
      </Box>
    </>
  );
};

export default PatientClinicNoteReport;
