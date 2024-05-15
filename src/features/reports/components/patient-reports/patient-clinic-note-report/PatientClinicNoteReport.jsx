import { Box, Grid, MenuItem } from '@mui/material';
import React, { useRef, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  ExportPatientAnalysisSummary,
  GetPatientAnalysisSummary,
  GetReportBUApi,
  GetReportStaff,
  GetReportStaffSp,
  getPatientRegisterUser,
} from '../../../config/ReportsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { getDateFormate } from 'src/constants/helper';
import { handleSpSubSpStaff } from '../../../config/ReportsSlice';
import DropDown from 'src/components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import DatePicker from 'react-datepicker';
import SearchInvoicePatient from 'src/features/billing-new/components/SearchInvoicePatient';

const PatientClinicNoteReport = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: '',
      speciality_id: '',
      sub_specialty_id: [],
      start_date: '',
      end_date: '',
      created_by_id: '',
      patient_id: '',
      staff_id: '',
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUList, reportStaffSpList, reportStaffList, selectedStaff, patientAnalysisSummaryList } = useSelector(
    (state) => state.ReportsSlice
  );
  //   console.log(patientAnalysisSummaryList);

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [show, setShow] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(false);
  const [createdByList, setCreatedByList] = useState([]);

  const body = {
    business_unit_id: watch('business_unit_id') || '',
    speciality_id: watch('speciality_id')?.id || '',
    sub_speciality_id: watch('sub_speciality_id')?.id || '',
    starff_ids: [],
    status: watch('status'),
    gender: watch('gender'),
    last_visit_status: watch('last_visit_status'),
    start_point: 0,
    limit: rowsPerPage,
    start_date: getDateFormate(watch('start_date')) || '',
    end_date: getDateFormate(watch('end_date')) || '',
  };

  const fetchList = () => {
    setLoading(true);
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });
    body.business_unit_id = watch('business_unit_id')?.id || null;
    body.speciality_id = watch('speciality_id')?.id || null;
    body.starff_ids = arr || [];
    body.status = watch('status');
    body.gender = watch('gender');
    body.last_visit_status = watch('last_visit_status');
    body.limit = arr;
    body.start_date = getDateFormate(watch('start_date')) || '';
    body.end_date = getDateFormate(watch('end_date')) || '';

    dispatch(GetPatientAnalysisSummary(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
    dispatch(
      handleSpSubSpStaff({
        check: 'sp',
        newData: reportStaffSpList[0],
      })
    );
  };

  const handleOpenBU = () => {
    if (reportBUList?.length === 0) {
      dispatch(GetReportBUApi(userData?.id));
    }
  };

  const handlePatientName = (newValue) => {
    // setIsClear(false);
    setValue('patient_id', newValue || '');
    body.patient_id = newValue?.id || '';
    // fetchList();
  };

  const handleStaffOpen = () => {
    if (reportStaffList?.length === 0) {
      dispatch(GetReportStaff());
    }
  };

  const handleStaffChange = (newValue) => {
    if (newValue) {
      dispatch(
        GetReportStaffSp({
          date: '',
          practitioner_id: newValue?.id,
          allow_multiple_appointments: newValue?.allow_multiple_appointments,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setValue('speciality_id', data?.data[0]);
          }
        });
    } else {
      setValue('speciality_id', '');
    }
  };

  const handleSpChange = (newValue) => {};

  const handleCreatedByOpen = () => {
    if (createdByList?.length === 0) {
      dispatch(getPatientRegisterUser())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setCreatedByList(data?.data);
          }
        });
    }
  };

  const handleCreatedByChange = () => {};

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
    setLoading(true);
    setRowsPerPage(10);
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });

    const body = {
      business_unit_id: data?.business_unit_id?.id || '',
      speciality_id: data?.speciality_id?.id,
      sub_speciality_id: data[0]?.sub_specialities[0]?.id,
      speciality_id: data?.speciality_id?.id || '',
      sub_speciality_id: data?.sub_speciality_id?.id || '',
      starff_ids: arr,
      status: data?.status,
      gender: data?.gender,
      last_visit_status: data?.last_visit_status,
      start_point: 0,
      limit: 10,
      start_date: getDateFormate(watch('start_date')) || '',
      end_date: getDateFormate(watch('end_date')) || '',
    };

    dispatch(GetPatientAnalysisSummary(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  const downloadExcel = () => {
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });

    const body = {
      business_unit_id: watch('business_unit_id') || '',
      speciality_id: watch('speciality_id')?.id || '',
      sub_speciality_id: watch('sub_speciality_id')?.id || '',
      starff_ids: arr,
      status: watch('status'),
      gender: watch('gender'),
      last_visit_status: watch('last_visit_status'),
      start_point: 0,
      limit: rowsPerPage,
      start_date: getDateFormate(watch('start_date')) || '',
      end_date: getDateFormate(watch('end_date')) || '',
    };

    dispatch(ExportPatientAnalysisSummary(body));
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
          //   changehandler={(newValue) => {
          //     dispatch(GetBuSpSubSpAndStaff(newValue?.id))
          //       .unwrap()
          //       .then(({ data: { data } }) => {
          //         dispatch(
          //           handleSpSubSpStaff({
          //             check: 'sp',
          //             newData: data[0],
          //           })
          //         );
          //       });
          //   }}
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
          //   disabled={!watch('staff_id')?.id}
          list={reportStaffSpList}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.speciality_name || ''}
          changehandler={(newValue) => handleSpChange(newValue)}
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

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Patient Clinic Note Summary
          </HeadTitle>
          <Wrapper>
            <MoreIcon onClick={(event) => setShow(event.currentTarget)} />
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
        {/* <PatientAnalysisRptTable
          tableData={patientAnalysisSummaryList?.data}
          filters={filters}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        /> */}
      </Box>
    </>
  );
};

export default PatientClinicNoteReport;

const statusList = ['Scheduled', 'Confirmed', 'Arrived', 'Visited', 'Cancelled', 'No Show', 'Walk In'];

// useEffect(() => {
//     if (fetchRef.current) return;
//     fetchRef.current = true;
//     if ((userData?.id && reportBUList?.length === 0) || reportStaffSpList?.length === 0) {
//       setLoading(true);
//       dispatch(GetReportBUApi(userData?.id))
//         .unwrap()
//         .then(({ data: { data } }) => {
//           var buId = data[0]?.id;
//           setValue('business_unit_id', data[0]);
//           dispatch(GetBuSpSubSpAndStaff(buId))
//             .unwrap()
//             .then(({ data: { data } }) => {
//               dispatch(
//                 handleSpSubSpStaff({
//                   check: 'sp',
//                   newData: data[0],
//                 })
//               );
//               const body = {
//                 business_unit_id: buId,
//                 speciality_id: data[0]?.id,
//                 sub_speciality_id: data[0]?.sub_specialities[0]?.id,
//                 starff_ids: [],
//                 status: watch('status'),
//                 gender: '',
//                 last_visit_status: '',
//                 start_point: 0,
//                 limit: 10,
//                 start_date: '',
//                 end_date: '',
//               };

//               dispatch(GetPatientAnalysisSummary(body))
//                 .unwrap()
//                 .then(({ data }) => {
//                   setTotalRows(data?.total_rows);
//                   setLoading(false);
//                 });
//             });
//         });
//     }
//   }, []);
