import {
  Autocomplete,
  Checkbox,
  Chip,
  FormControlLabel,
  Grid,
  MenuItem,
  TableCell,
  TableRow,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from '../../../../components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from '../../../../services/shared/sharedStyle';
import NoData from '../../../../components/ui/NoData';
import MuiTable from '../../../../components/ui/MuiTable';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  ExportPatientAnalysisSummary,
  GetBuSpSubSpAndStaff,
  GetPatientAnalysisSummary,
  GetReportBUApi,
} from '../../config/ReportsApi';
import MuiAutoComplete from '../../../../components/form/MuiAutoComplete';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import { getDateFormate } from '../../../../constants/helper';
import { handleSpSubSpStaff } from '../../config/ReportsSlice';
import MuiPagination from '../../../../components/form/MuiPagination';
import MuiSelect from '../../../../components/form/MuiSelect';
import DropDown from '../../../../components/ui/DropDown';

const PatientAnalysisSummary = () => {
  const dispatch = useDispatch();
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

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if ((userData?.id && reportBUList?.length === 0) || reportSpecialityList?.length === 0) {
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buId = data[0]?.id;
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

              dispatch(GetPatientAnalysisSummary(body));
            });
        });
    } else {
      var arr = [];
      selectedStaff?.map((item) => {
        arr.push(item?.id);
      });

      const body = {
        business_unit_id: watch('branch') || reportBUList[0]?.id,
        speciality_id: watch('speciality_id')?.id || reportSpecialityList[0]?.id,
        sub_speciality_id: watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id,
        starff_ids: arr,
        status: watch('status'),
        gender: watch('gender'),
        last_visit_status: watch('last_visit_status'),
        start_point: page1,
        limit: rowsPerPage1,
        start_date: getDateFormate(watch('start_date')) || '',
        end_date: getDateFormate(watch('end_date')) || '',
      };

      dispatch(GetPatientAnalysisSummary(body));
      dispatch(
        handleSpSubSpStaff({
          check: 'sp',
          newData: reportSpecialityList[0],
        })
      );
    }
  }, [page1, rowsPerPage1]);

  const handleFilters = (data) => {
    setPage1(0);
    setRowsPerPage1(10);
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });

    const body = {
      business_unit_id: data?.branch?.id || reportBUList[0]?.id,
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

    dispatch(GetPatientAnalysisSummary(body));
  };

  const handleLastVisit = (newValue) => {
    let today = new Date();
    let firstDate = new Date(new Date().setDate(today.getDate()));
    let priorDate = new Date(new Date().setDate(today.getDate() - newValue));
    setValue('start_date', priorDate.toLocaleDateString());
    setValue('end_date', firstDate.toLocaleDateString());
  };

  const downloadExcel = () => {
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });

    const body = {
      business_unit_id: watch('branch') || reportBUList[0]?.id,
      speciality_id: watch('speciality_id')?.id || reportSpecialityList[0]?.id,
      sub_speciality_id: watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id,
      starff_ids: arr,
      status: watch('status'),
      gender: watch('gender'),
      last_visit_status: watch('last_visit_status'),
      start_point: page1,
      limit: rowsPerPage1,
      start_date: getDateFormate(watch('start_date')) || '',
      end_date: getDateFormate(watch('end_date')) || '',
    };

    dispatch(ExportPatientAnalysisSummary(body));
  };

  const handleReset = () => {};

  return (
    <>
      <Grid
        container
        spacing={2}
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleFilters(data))}
        onReset={() => handleReset()}
      >
        <Grid item xs={12}>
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
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="branch"
            label={t('branch')}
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
            label={t('speciality')}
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
            label={t('sub speciality')}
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
            renderInput={(params) => (
              <TextField focused {...params} label="practitioner" placeholder="Select multiple.." />
            )}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSelect
            name="gender"
            label={t('gender')}
            control={control}
            rules={{
              required: false,
            }}
          >
            {genderList.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSelect
            name="status"
            label={t('appointment status')}
            control={control}
            rules={{
              required: false,
            }}
          >
            {statusList.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSelect
            name="last_visit_status"
            label={t('last visit status')}
            list={lastVisitStatusList}
            changeHandler={(newValue) => handleLastVisit(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <MuiSubmitBtn text={t('filter')} />
        </Grid>
        <Grid item xs={12}>
          {patientAnalysisSummaryList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={Titles}>
                {patientAnalysisSummaryList?.data?.map((item, index) => (
                  <TableRow key={item?.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{item?.patient_mrn}</TableCell>
                    <TableCell>{item?.patient_name}</TableCell>
                    <TableCell>{item?.gender}</TableCell>
                    <TableCell>{item?.phone}</TableCell>
                    <TableCell>{item?.email}</TableCell>
                    <TableCell>{item?.location}</TableCell>
                    <TableCell>{item?.date_created}</TableCell>
                    <TableCell>{item?.last_visit}</TableCell>
                    <TableCell>{item?.service_description}</TableCell>
                    <TableCell>{item?.package_service_description}</TableCell>
                    <TableCell>{item?.doctor_name}</TableCell>
                    <TableCell>{item?.invoice_number}</TableCell>
                    <TableCell>{item?.last_payment}</TableCell>
                    <TableCell>{item?.last_status}</TableCell>
                  </TableRow>
                ))}
              </MuiTable>
              <MuiPagination
                page={page1}
                rowsPerPage={rowsPerPage1}
                setPage={setPage1}
                setRowsPerPage={setRowsPerPage1}
                label={t('appointment reports per page')}
                count={patientAnalysisSummaryList?.total_rows}
              />
            </>
          ) : (
            <NoData value={t('summary')} />
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default PatientAnalysisSummary;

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

const Titles = [
  'Sr.',
  'mrn',
  'patient name',
  'gender',
  'mobile',
  'email',
  'location',
  'date created',
  'last visit',
  'last service',
  'last package',
  'last doctor',
  'last invoice',
  'last payment',
  'last status',
];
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
