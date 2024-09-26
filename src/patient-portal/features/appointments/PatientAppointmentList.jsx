import React, { useEffect, useState } from 'react';
import {
  Autocomplete,
  Box,
  Checkbox,
  Chip,
  FormControl,
  FormControlLabel,
  Grid,
  IconButton,
  InputLabel,
  Select,
  MenuItem,
  TextField,
} from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { getDateFormate } from 'src/constants/helper';
import { useRef } from 'react';
import moment from 'moment';
import PatientAppointmentTable from './PatientAppointmentTable';
import { GetTreatmentNoteBUApi } from 'src/features/forms/pages/treatment-notes-templates/config/TreatmentNotesTemplatesApi';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetAllAppointments, GetPatientBUApi, GetPractitionerSpecialty } from './config/PatientAptApi';
import { useNavigate, useParams } from 'react-router-dom';
import { HeadTitle, TitleWrapper, Wrapper, insuranceStyle } from 'src/services/shared/sharedStyle';
import AddIcon from '@mui/icons-material/Add';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { handleSpSubSpStaff } from 'src/features/reports/config/ReportsSlice';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiTextField from 'src/components/form/MuiTextField';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import AddUpdateAppt from 'src/features/schedules/add-update-appt';
import { handleAptFrom, setApptModal } from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';
import { GetApptStatus } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';
import { GetPractitionerList } from './config/PatientAptApi';
import { handlePatientAptFilters } from './config/PatientAptSlice';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const PatientAppointmentList = () => {
  const dispatch = useDispatch();
  // const { id } = useParams();
  const id = 279334;
  const fetchData = useRef(false);
  const apptNoRef = useRef();
  const navigate = useNavigate();
  const { control, watch, setValue, reset } = useForm({
    defaultValues: {
      start_date: null,
      end_date: null,
      business_unit_id: '',
      appointment_status: '',
      bill_type: '',
      appointment_id: '',
      speciality_id: '',
      sub_speciality_id: '',
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportSpecialityList, reportSubSpecialityList, reportDoctorList, selectedStaff } = useSelector(
    (state) => state.ReportsSlice
  );
  const { apptModal } = useSelector((state) => state.AddUpdateApptSlice);
  const { patientAppointmentsList, singlePatientView } = useSelector((state) => state.PatientSlice);
  const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);
  const { businessUnitList, practitionerList, patientAptFilters, appointmentList, practitionerSpList } = useSelector(
    (state) => state.PatientAptSlice
  );

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(true);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
  };

  const handleFilter = (args) => {
    dispatch(handlePatientAptFilters(args));
  };

  const fetchList = () => {
    setLoading(true);
    // let docIds = selectedStaff.map((a) => a.id);

    const obj = {
      start_date: patientAptFilters.start_date ? moment(patientAptFilters.start_date).format('DD-MM-YYYY') : '',
      end_date: patientAptFilters.end_date ? moment(patientAptFilters.end_date).format('DD-MM-YYYY') : '',
      appointment_status: '', // for the time empty
      patient_id: '279334',
      staff_id: patientAptFilters.staff_id?.id || '',
      business_unit_id: patientAptFilters.business_unit_id?.id || '',
      ...body,
    };

    dispatch(GetAllAppointments(obj))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  useEffect(() => {
    if (fetchData.current) return;
    fetchData.current = true;
    // dispatch(GetApptStatus('Appointment Listing in Patient'));

    // dispatch(GetPatientBUApi(userData?.id))
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data.success) {
    //       dispatch(GetPractitionerList(data?.data[0]?.id))
    //         .unwrap()
    //         .then(({ data: { data } }) => {
    //           // setValue('sub_speciality_id', data[0]?.sub_specialities[0]);
    //           // dispatch(
    //           //   handleSpSubSpStaff({
    //           //     check: 'sp',
    //           //     newData: data[0],
    //           //   })
    //           // );
    //           fetchList();
    //         });
    //     }
    //   });

    dispatch(GetPractitionerList(77))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          handleFilter({ check: 'staff_id', value: (data?.data && data?.data.length > 0 && data?.data[0]) || '' });
          dispatch(
            GetPractitionerSpecialty({
              business_unit_id: patientAptFilters?.business_unit_id || 77,
              date: moment().format('DD-MM-YYYY') || '',
              practitioner_id: (data?.data && data?.data.length > 0 && data?.data[0] && data?.data[0]?.id) || '',
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data.success) {
                handleFilter({
                  check: 'speciality_id',
                  value: (data?.data && data?.data.length > 0 && data?.data[0]) || '',
                });
                fetchList();
              }
            });
        }
      });
  }, []);

  const handleApptIdChange = (newValue) => {
    apptNoRef.current = newValue;
    body.appointment_id = apptNoRef.current;
  };

  const handleBillType = (newValue) => {
    body.bill_type = newValue;
  };

  const handlePageChange = (page) => {
    // console.log(body);
    body.start_point = page - 1;
    fetchList();
  };

  const handlePerRowsChange = (newPerPage, page) => {
    // console.log(body);
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  };

  const handleSp = (newValue) => {
    setValue('sub_speciality_id', newValue?.sub_specialities[0]);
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
  };

  const handleSubSp = (newValue) => {
    dispatch(
      handleSpSubSpStaff({
        check: 'sub',
        newData: newValue,
      })
    );
  };

  const handleDoctorChange = (value) => {
    handleFilter({
      check: 'staff_id',
      value,
    });
    handleFilter({ check: 'speciality_id', value: '' });
    if (!value) {
      return;
    }
    dispatch(
      GetPractitionerSpecialty({
        business_unit_id: patientAptFilters?.business_unit_id || 77,
        date: moment().format('DD-MM-YYYY') || '',
        practitioner_id: value?.id | '',
      })
    );
  };

  // const handleSp = (newValue) => {
  //   if (subSpValue) {
  //     var subSpValue = null;
  //     if (newValue !== -1) {
  //       const findObj = calendarSpList?.find((i) => i?.id === newValue);
  //       subSpValue = findObj?.sub_specialities?.length > 0 ? findObj?.sub_specialities[0]?.id : '';
  //     } else {
  //       subSpValue = '';
  //     }
  //     // dispatch(
  //     //   handleAptFilterBody({
  //     //     check: 'sp',
  //     //     newValue,
  //     //     subSpValue,
  //     //   })
  //     // );
  //     const body = {
  //       date: apptFilterObj?.appt_date,
  //       patient_id: apptFilterObj?.patient_id,
  //       appointment_status: apptFilterObj?.appt_status === 999 ? '' : apptFilterObj?.appt_status,
  //       practitioner_id: apptFilterObj?.staff_id || '',
  //       sub_speciality_id: subSpValue,
  //     };
  //     handleCalendarApi(body);
  //   }
  // };
  const filters = (
    <Grid container spacing={2} marginTop>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Branch')}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          disableClearable={true}
          list={businessUnitList}
          getOptionLabel={(option) => option?.name || businessUnitList[0]?.name || ''}
          changehandler={(newValue) => {
            dispatch(GetPractitionerList(newValue?.id))
              .unwrap()
              .then(({ data: { data } }) => {
                // dispatch(
                //   handleSpSubSpStaff({
                //     check: 'sp',
                //     newData: data[0],
                //   })
                // );
              });
          }}
          onOpen={() => {
            if (businessUnitList?.length === 0) {
              dispatch(GetTreatmentNoteBUApi(userData?.id));
            }
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          size="small"
          id="staff_id"
          options={practitionerList || ''}
          getOptionLabel={(option) => option?.name || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={patientAptFilters?.staff_id || ''}
          onChange={(_, data) => handleDoctorChange(data)}
          // inputValue={staff}
          // onInputChange={(_, value) => setStaff(value)}
          renderInput={(params) => (
            <TextField
              {...params}
              id="staff_id"
              label={t('practitioner')}
              placeholder={t('choose')}
              focused
              variant="outlined"
            />
          )}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          size="small"
          id="speciality_id"
          options={practitionerSpList || ''}
          getOptionLabel={(option) => option?.speciality_name || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={patientAptFilters?.speciality_id || ''}
          onChange={(_, value) => handleFilter({ check: 'speciality_id', value })}
          renderInput={(params) => (
            <TextField
              {...params}
              id="staff_id"
              label={t('speciality')}
              placeholder={t('choose')}
              focused
              variant="outlined"
            />
          )}
        />
      </Grid>

      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiTextField
          name="appointment_id"
          label={t('Appointment Id')}
          placeholder="12345"
          required={false}
          changehandler={(value) => handleFilter({ check: 'appointment_id', value })}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>

      {/* for the time  comment */}
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSelect
          name="appointment_status"
          label={t('Appointment Status')}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">All</MenuItem>
          {apptStatusList.map((item) => (
            <MenuItem value={item?.id}>{item?.name}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSelect
          name="bill_type"
          label="Bill Type"
          changeHandler={(value) => handleFilter({ check: 'bill_type', value })}
          value={patientAptFilters.bill_type || ''}
        >
          <MenuItem value="">All</MenuItem>
          {billTypeList.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={patientAptFilters.start_date || ''}
          onChange={(value) => {
            handleFilter({ check: 'start_date', value });
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={patientAptFilters.end_date || ''}
          onChange={(value) => {
            handleFilter({ check: 'end_date', value });
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSubmitBtn text="filter" marginLeft="0" onClick={() => fetchList()} />
      </Grid>
    </Grid>
  );

  const clearFilters = () => {
    reset();
    dispatch(
      handleSpSubSpStaff({
        check: 'doc',
        newData: [],
      })
    );
    fetchList();
  };

  const handlePatientNewAppt = () => {
    dispatch(setApptModal(true));
    dispatch(handleAptFrom('apptList'));
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          {t('Appointments')}
          <IconButton
            className="addIconStyle"
            onClick={() => handlePatientNewAppt()}
            // onClick={() => {
            //   navigate('/appointment', {
            //     state: {
            //       isApptFromPatient: true,
            //       iqama_id_no: singlePatientView?.iqama_id_no,
            //     },
            //   });
            // }}
          >
            <AddIcon />
          </IconButton>
        </HeadTitle>
        <Wrapper>
          <IconButton
            sx={{
              backgroundColor: (t) => (isShow ? t.palette.grey[300] : ''),
              color: (t) => (isShow ? t.palette.secondary.main : ''),
            }}
            onClick={() => setIsShow(!isShow)}
          >
            <FilterAltIcon />
          </IconButton>
          <IconButton onClick={() => clearFilters()}>
            <FilterAltOffIcon />
          </IconButton>
        </Wrapper>
      </TitleWrapper>
      <PatientAppointmentTable
        tableData={appointmentList || []}
        watch={watch}
        filters={isShow ? filters : ''}
        loading={loading}
        fetchList={fetchList}
        totalRows={totalRows}
        docIds={selectedStaff.map((v) => v.id)}
        handlePageChange={handlePageChange}
        handlePerRowsChange={handlePerRowsChange}
      />

      {/* {apptModal && <AddUpdateAppt />} */}
    </>
  );
};

export default PatientAppointmentList;
const ApptList = ['Scheduled', 'Confirmed', 'Arrived', 'Visited', 'Cancelled', 'No Show'];
const billTypeList = ['Cash', 'Insurance', 'Credit'];

// const dropDownStyle = {
//   '& .MuiAutocomplete-tag': {
//     height: '1.4rem',
//     fontSize: '12px !important',
//     maxWidth: '70px !important',
//     '& .MuiChip-deleteIcon': {
//       fontSize: '15px !important',
//     },
//   },
// };

const patientTreatmentNoteWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  padding: '13px',
  backgroundColor: '#fff',
  '.addIconStyle': {
    marginLeft: '5px',
    ':hover': {
      backgroundColor: (t) => t.palette.primary.main,
      color: (t) => t.palette.common.white,
    },
  },
};

{
  /* <Autocomplete
          multiple
          sx={dropDownStyle}
          limitTags={1}
          size="small"
          disableCloseOnSelect
          options={businessUnitList}
          value={buSelected}
          onChange={(_, newValue) => handleBuChange(newValue)}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || ''}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option?.name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option?.name} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => (
            <TextField focused {...params} label={t('Select Business Unit')} placeholder="Select multiple.." />
          )}
          onOpen={() => {
            if (businessUnitList?.length === 0) {
              dispatch(GetTreatmentNoteBUApi(userData?.id));
            }
          }}
        /> */
}
