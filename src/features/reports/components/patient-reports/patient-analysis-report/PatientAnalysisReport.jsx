import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, MenuItem, TextField } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  ExportPatientAnalysisSummary,
  GetBuSpSubSpAndStaff,
  GetPatientAnalysisSummary,
  GetReportBUApi,
} from '../../../config/ReportsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { getDateFormate } from 'src/constants/helper';
import { handleSpSubSpStaff } from '../../../config/ReportsSlice';
import MuiSelect from 'src/components/form/MuiSelect';
import DropDown from 'src/components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import PatientAnalysisRptTable from './PatientAnalysisRptTable';

const PatientAnalysisReport = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: null,
      speciality_id: '',
      sub_speciality_id: '',
      starff_ids: [],
      start_point: 0,
      limit: 10,
      gender: '',
      last_visit_status: '',
      status: '',
      start_date: '',
      end_date: '',
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const {
    reportBUList,
    reportSpecialityList,
    reportSubSpecialityList,
    reportDoctorList,
    selectedStaff,
    patientAnalysisSummaryList,
  } = useSelector((state) => state.ReportsSlice);
  //   console.log(patientAnalysisSummaryList);

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [show, setShow] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(false);

  const body = {
    business_unit_id: watch('business_unit_id') || reportBUList[0]?.id,
    speciality_id: watch('speciality_id')?.id || reportSpecialityList[0]?.id,
    sub_speciality_id: watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id,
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
        newData: reportSpecialityList[0],
      })
    );
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if ((userData?.id && reportBUList?.length === 0) || reportSpecialityList?.length === 0) {
      setLoading(true);
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buId = data[0]?.id;
          setValue('business_unit_id', data[0]);
          dispatch(GetBuSpSubSpAndStaff(buId))
            .unwrap()
            .then(({ data: { data } }) => {
              dispatch(
                handleSpSubSpStaff({
                  check: 'sp',
                  newData: data[0],
                })
              );
              const body = {
                business_unit_id: buId,
                speciality_id: data[0]?.id,
                sub_speciality_id: data[0]?.sub_specialities[0]?.id,
                starff_ids: [],
                status: watch('status'),
                gender: '',
                last_visit_status: '',
                start_point: 0,
                limit: 10,
                start_date: '',
                end_date: '',
              };

              dispatch(GetPatientAnalysisSummary(body))
                .unwrap()
                .then(({ data }) => {
                  setTotalRows(data?.total_rows);
                  setLoading(false);
                });
            });
        });
    }
  }, []);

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
      business_unit_id: data?.business_unit_id?.id || reportBUList[0]?.id,
      speciality_id: data?.speciality_id?.id,
      sub_speciality_id: data[0]?.sub_specialities[0]?.id,
      speciality_id: data?.speciality_id?.id || reportSpecialityList[0]?.id,
      sub_speciality_id: data?.sub_speciality_id?.id || reportSubSpecialityList[0]?.id,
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

  const handleLastVisit = (newValue) => {
    let today = new Date();
    let firstDate = new Date(new Date().setDate(today.getDate()));
    let priorDate = new Date(new Date().setDate(today.getDate() - newValue));
    setValue('start_date', priorDate);
    setValue('end_date', firstDate);
  };

  const downloadExcel = () => {
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });

    const body = {
      business_unit_id: watch('business_unit_id') || reportBUList[0]?.id,
      speciality_id: watch('speciality_id')?.id || reportSpecialityList[0]?.id,
      sub_speciality_id: watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id,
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
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Branch')}
          disableClearable={true}
          list={reportBUList}
          getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
          changehandler={(newValue) => {
            dispatch(GetBuSpSubSpAndStaff(newValue?.id))
              .unwrap()
              .then(({ data: { data } }) => {
                dispatch(
                  handleSpSubSpStaff({
                    check: 'sp',
                    newData: data[0],
                  })
                );
              });
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="speciality_id"
          label={t('Speciality')}
          disableClearable={true}
          list={reportSpecialityList}
          getOptionLabel={(option) => option?.speciality_name || reportSpecialityList[0]?.speciality_name}
          changehandler={(newValue) => {
            dispatch(
              handleSpSubSpStaff({
                check: 'sp',
                newData: newValue,
              })
            );
            dispatch(
              handleSpSubSpStaff({
                check: 'doc',
                newData: [],
              })
            );
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="sub_speciality_id"
          label={t('Sub Speciality')}
          disableClearable={true}
          list={reportSubSpecialityList}
          getOptionLabel={(option) => option?.name || reportSubSpecialityList[0]?.name}
          changehandler={(newValue) => {
            dispatch(
              handleSpSubSpStaff({
                check: 'sub',
                newData: newValue,
              })
            );
          }}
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
          options={reportDoctorList}
          disableCloseOnSelect={true}
          getOptionLabel={(option) => option?.name}
          value={selectedStaff}
          onChange={(_, newValue) => {
            dispatch(
              handleSpSubSpStaff({
                check: 'doc',
                newData: newValue,
              })
            );
          }}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => <TextField focused {...params} label="Select practitioners.." />}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiSelect
          name="gender"
          label={t('Gender')}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">Gender</MenuItem>
          {genderList.map((item) => (
            <MenuItem value={item}>{item}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiSelect
          name="status"
          label={t('Appointment Status')}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">Appointment Status</MenuItem>
          {statusList.map((item) => (
            <MenuItem value={item}>{item}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiSelect
          name="last_visit_status"
          label={t('Last Visit Status')}
          list={lastVisitStatusList}
          changeHandler={(newValue) => handleLastVisit(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">Last Visit Status</MenuItem>
        </MuiSelect>
      </Grid>

      <Grid item xs={12} md={3}>
        <MuiSubmitBtn text={t('filter')} />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Patient Analysis Summary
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
        <PatientAnalysisRptTable
          tableData={patientAnalysisSummaryList?.data}
          filters={filters}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
        {/* <PackageRptTableFooter calcInfo={patientAnalysisSummaryList?.calculation_Info} /> */}
      </Box>
    </>
  );
};

export default PatientAnalysisReport;

const genderList = ['Male', 'Female', 'Other'];

const lastVisitStatusList = [
  {
    id: 1,
    title: 'All time',
  },
  {
    id: 6,
    title: '1 Week(since last visit)',
  },
  {
    id: 13,
    title: '2 Week(since last visit)',
  },
  {
    id: 20,
    title: '3 Week(since last visit)',
  },
  {
    id: 29,
    title: '1 Month(since last visit)',
  },
  {
    id: 59,
    title: '2 Month(since last visit)',
  },
  {
    id: 89,
    title: '3 Month(since last visit)',
  },
  {
    id: 119,
    title: '4 Month(since last visit)',
  },
  {
    id: 149,
    title: '5 Month(since last visit)',
  },
  {
    id: 179,
    title: '6 Month(since last visit)',
  },
  {
    id: 359,
    title: '1 Year(since last visit)',
  },
];

const statusList = ['Scheduled', 'Confirmed', 'Arrived', 'Visited', 'Cancelled', 'No Show', 'Walk In'];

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
