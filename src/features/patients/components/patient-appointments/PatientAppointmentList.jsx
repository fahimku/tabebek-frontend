import React, { useEffect, useState } from 'react';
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
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { getDateFormate } from 'src/constants/helper';
import { useRef } from 'react';
import PatientAppointmentTable from './PatientAppointmentTable';
import { GetTreatmentNoteBUApi } from 'src/features/forms/pages/treatment-notes-templates/config/TreatmentNotesTemplatesApi';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetPatientAppointments } from '../../config/PatientApi';
import { useNavigate, useParams } from 'react-router-dom';
import { HeadTitle, TitleWrapper, Wrapper, insuranceStyle } from 'src/services/shared/sharedStyle';
import AddIcon from '@mui/icons-material/Add';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetBuSpSubSpAndStaff } from 'src/features/reports/config/ReportsApi';
import { handleSpSubSpStaff } from 'src/features/reports/config/ReportsSlice';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiTextField from 'src/components/form/MuiTextField';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import AddUpdateAppt from 'src/features/schedules/add-update-appt';
import { handleAptFrom, setApptModal } from 'src/features/schedules/add-update-appt/config/AddUpdateApptSlice';
import { GetApptStatus } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';

const PatientAppointmentList = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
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
  const { buNotesList } = useSelector((state) => state.TreatmentNotesTemplatesSlice);
  const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(true);

  const patientApptRef = useRef(null)

  const body = {
    start_point: 0,
    limit: rowsPerPage,
    business_unit_id: '',
    speciality_id: '',
    sub_speciality_id: '',
    staff_id: [],
    start_date: null,
    end_date: null,
    patient_id: id,
    appointment_status: '',
    bill_type: '',
    appointment_id: '',
  };

  const fetchList = () => {
    setLoading(true);
    let docIds = selectedStaff.map((a) => a.id);

    body.business_unit_id = watch('business_unit_id')?.id;
    body.speciality_id = watch('speciality_id')?.id;
    body.sub_speciality_id = watch('sub_speciality_id')?.id ? [watch('sub_speciality_id')?.id] : [];
    body.staff_id = docIds;
    body.appointment_status = watch('appointment_status');
    body.bill_type = watch('bill_type');
    body.appointment_id = watch('appointment_id');
    body.start_date = watch('start_date') ? getDateFormate(watch('start_date')) : null;
    body.end_date = watch('end_date') ? getDateFormate(watch('end_date')) : null;

    dispatch(GetPatientAppointments(body))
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
    dispatch(GetApptStatus('Appointment Listing in Patient'));

    dispatch(GetTreatmentNoteBUApi(userData?.id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          dispatch(GetBuSpSubSpAndStaff(data?.data[0]?.id))
            .unwrap()
            .then(({ data: { data } }) => {
              // setValue('sub_speciality_id', data[0]?.sub_specialities[0]);
              dispatch(
                handleSpSubSpStaff({
                  check: 'sp',
                  newData: data[0],
                })
              );
              fetchList();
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

  useEffect(() => {
    if (!patientApptRef.current) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission behavior
        fetchList(0, 10);
      }
    };

    const inputElement = patientApptRef.current;
    inputElement.addEventListener('keydown', handleKeyDown);

    return () => {
      inputElement.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filters = (
    <Grid container spacing={2} marginTop ref={patientApptRef} >
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Branch')}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          disableClearable={true}
          list={buNotesList}
          getOptionLabel={(option) => option?.name || buNotesList[0]?.name || ''}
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
          onOpen={() => {
            if (buNotesList?.length === 0) {
              dispatch(GetTreatmentNoteBUApi(userData?.id));
            }
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="speciality_id"
          label={t('Speciality')}
          disableClearable={true}
          list={reportSpecialityList}
          getOptionLabel={(option) => option?.speciality_name || ''}
          // || reportSpecialityList[0]?.speciality_name
          changehandler={(newValue) => handleSp(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="sub_speciality_id"
          label={t('Sub Speciality')}
          disableClearable={true}
          disabled={!watch('speciality_id')?.id}
          list={reportSubSpecialityList || []}
          getOptionLabel={(option) => option?.name || ''}
          // || reportSubSpecialityList[0]?.name
          changehandler={(newValue) => handleSubSp()}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={1}
          size="small"
          disabled={!watch('sub_speciality_id')?.id}
          options={reportDoctorList || []}
          disableCloseOnSelect={true}
          getOptionLabel={(option) => option?.name || ''}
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
            <TextField focused {...params} label="Practitioner" placeholder="Select multiple.." />
          )}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiTextField
          innerRef={apptNoRef}
          name="appointment_id"
          label={t('Appointment Id')}
          placeholder="12345"
          required={false}
          changehandler={(newValue) => handleApptIdChange(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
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
          changeHandler={(newValue) => handleBillType(newValue)}
          control={control}
          rules={{
            required: false,
          }}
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
        <MuiDatePicker
          name="start_date"
          label={t('start_date')}
          maxDate={watch('end_date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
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
        tableData={patientAppointmentsList}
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
          options={buNotesList}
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
            if (buNotesList?.length === 0) {
              dispatch(GetTreatmentNoteBUApi(userData?.id));
            }
          }}
        /> */
}
