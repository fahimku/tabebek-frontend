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
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import AddIcon from '@mui/icons-material/Add';
import {
  AllAppointmentsData,
  ExportAppointmentSummary,
  GetBuSpSubSpAndStaff,
  GetReportBUApi,
} from '../reports/config/ReportsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDatePicker from 'src/components/form/MuiDatePicker';

import { getToday, getDateFormate } from 'src/constants/helper';
import { handleFiltersAllAppointmentReport, handleSpSubSpStaff } from '../reports/config/ReportsSlice';
import MuiSelect from 'src/components/form/MuiSelect';
import DropDown from 'src/components/ui/DropDown';
import { reportTableWrapper } from '../reports/components/insuranceCompanyReports/alrajhi-report/AlrajhiReport';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import waitingAppointmentTable from './waiting-appointment-table';
import SearchInvoicePatient from 'src/features/billing-new/components/SearchInvoicePatient';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import AddEditWaitingApp from './waiting-appointment-table/AddEditWaitingApp';
import { handleWaitingAppointmentsFilters } from './configs/WaitingAppointmentSlice';

const WaitingAppointmentMain = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      appointment_date: new Date(),
      patient_id: '',
      speciality_id: '',
      sub_speciality_id: '',
      staff_id: '',
      priority: '',
      sequence: '',
      note: '',
      type: 'Appointment', //Class/Appointment
      // class_id: '', // getting class_id
      class_recurring_id: '', // normal id
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUList, reportSpecialityList, reportSubSpecialityList, reportDoctorList, WaitingAppointmentFilters } =
    useSelector((state) => state.WaitingAppointmentSlice);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [selectedStaff, setSelectedStaff] = useState([]);
  const [speciality, setSpeciality] = useState([]);
  const [subSpeciality, setSubSpeciality] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [isClear, setIsClear] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(false);
  const [addEditShow, setAddEditShow] = useState(false);
  const [mode, setMode] = useState('');

  const body = {
    speciality_id: WaitingAppointmentFilters.speciality_id,
    sub_speciality_id: WaitingAppointmentFilters.sub_speciality_id,
    staff_ids: WaitingAppointmentFilters.staff_ids || '',
    patient_ids: WaitingAppointmentFilters.patient_ids || '',
    type: WaitingAppointmentFilters.type || '',
    start_point: 0,
    limit: rowsPerPage,
    start_date: getDateFormate(WaitingAppointmentFilters.start_date) || getDateFormate(getToday()),
    end_date: getDateFormate(WaitingAppointmentFilters.end_date) || getDateFormate(getToday()),
  };

  const handlePatientName = (newValue) => {
    setIsClear(false);
    // setValue('patient_ids', newValue?.id || '');
    handleFilter({ check: 'patient_ids', value: newValue?.id });
    body.patient_ids = [newValue?.id] || [];
  };

  const fetchList = () => {
    setLoading(true);

    // body.priority = WaitingAppointmentFilters.priority.id || reportBUList[0]?.id || '';
    body.speciality_id = WaitingAppointmentFilters.speciality_id || '';
    body.sub_speciality_id = WaitingAppointmentFilters.sub_speciality_id || '';
    body.staff_ids = WaitingAppointmentFilters.staff_ids?.map((item) => item?.id);
    body.patient_ids = WaitingAppointmentFilters.patient_ids ? [WaitingAppointmentFilters.patient_ids] : [];
    body.type = WaitingAppointmentFilters.type;
    body.start_date = getDateFormate(WaitingAppointmentFilters.start_date) || getDateFormate(getToday());
    body.end_date = getDateFormate(WaitingAppointmentFilters.end_date) || getDateFormate(getToday());

    dispatch(AllAppointmentsData(body))
      .unwrap()
      .then(({ data }) => {
        setTableData(data?.data);
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (userData?.id) {
      setLoading(true);
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            var buId = data?.data[0]?.id;

            if (!WaitingAppointmentFilters?.priority) {
              handleFilter({ check: 'priority', value: data?.data[0] });
            }
            dispatch(GetBuSpSubSpAndStaff(buId))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  var newObj = data?.data;
                  dispatch(
                    handleSpSubSpStaff({
                      check: 'sp',
                      newData: newObj[0],
                    })
                  );
                  const body = {
                    speciality_id: WaitingAppointmentFilters.speciality_id || '',
                    sub_speciality_id: WaitingAppointmentFilters.sub_speciality_id || '',
                    staff_ids: WaitingAppointmentFilters?.staff_ids || '',

                    patient_ids: WaitingAppointmentFilters.patient ? WaitingAppointmentFilters.patient : '',
                    type: WaitingAppointmentFilters.type || '',
                    start_point: WaitingAppointmentFilters.start_point,
                    limit: WaitingAppointmentFilters.limit,
                    start_date: getDateFormate(WaitingAppointmentFilters.start_date),
                    end_date: getDateFormate(WaitingAppointmentFilters.end_date),
                  };

                  dispatch(AllAppointmentsData(body))
                    .unwrap()
                    .then(({ data }) => {
                      setTableData(data?.data);
                      setTotalRows(data?.total_rows);
                      setLoading(false);
                    });
                }
              });
          }
        });
    } else {
    }
  }, []);

  const handleFilters = () => {
    setRowsPerPage(10);
    // fetchList();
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

  const handleFilter = (args) => {
    dispatch(handleWaitingAppointmentsFilters(args));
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
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          disableClearable={true}
          size="small"
          options={reportBUList}
          getOptionLabel={(option) => option?.name || ''}
          value={WaitingAppointmentFilters.priority}
          InputLabelProps={{
            shrink: true,
          }}
          onChange={(event, newValue) => {
            handleFilter({ check: 'priority', value: newValue });

            dispatch(GetBuSpSubSpAndStaff(newValue?.id))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  dispatch(
                    handleSpSubSpStaff({
                      check: 'sp',
                      newData: data?.data[0],
                    })
                  );
                }
              });
          }}
          renderInput={(params) => (
            <TextField
              InputLabelProps={{
                shrink: true,
              }}
              {...params}
              label={t('Branch')}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} isClear={isClear} />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          multiple
          limitTags={2}
          size="small"
          fullWidth
          sx={insuranceStyle}
          options={reportSpecialityList}
          disableCloseOnSelect={true}
          getOptionLabel={(option) => option?.speciality_name}
          value={WaitingAppointmentFilters.speciality_id}
          onChange={(e, newValue) => {
            handleFilter({
              check: 'speciality_id',
              value: newValue,
            });
          }}
          renderTags={(tagValue, getTagProps) =>
            tagValue
              ?.slice(0, 2)
              ?.map((option, index) => <Chip {...getTagProps({ index })} label={option.speciality_name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel
                label={option.speciality_name}
                control={
                  <Checkbox
                    size="sm"
                    checked={
                      selected ||
                      WaitingAppointmentFilters.speciality_id.some(
                        (item) => option.speciality_name === item.speciality_name
                      )
                    }
                  />
                }
              />
            </li>
          )}
          renderInput={(params) => <TextField focused {...params} label="Speciality" placeholder="Select multiple.." />}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={2}
          size="small"
          fullWidth
          options={reportSubSpecialityList}
          disableCloseOnSelect={true}
          getOptionLabel={(option) => option?.name}
          value={WaitingAppointmentFilters.sub_speciality_id}
          onChange={(_, newValue) => {
            handleFilter({ check: 'sub_speciality_id', value: newValue });
          }}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel
                label={option.name}
                control={
                  <Checkbox
                    size="sm"
                    checked={
                      selected || WaitingAppointmentFilters.sub_speciality_id.some((item) => option.name === item.name)
                    }
                  />
                }
              />
            </li>
          )}
          renderInput={(params) => (
            <TextField focused {...params} label={t('Sub Speciality')} placeholder="Select multiple.." />
          )}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={1}
          size="small"
          options={reportDoctorList}
          disableCloseOnSelect={true}
          getOptionLabel={(option) => option?.name}
          value={WaitingAppointmentFilters.staff_ids}
          onChange={(_, newValue) => {
            handleFilter({ check: 'staff_ids', value: newValue });
          }}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 2)?.map((option, index) => <Chip {...getTagProps({ index })} label={option.name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel
                label={option.name}
                control={
                  <Checkbox
                    size="sm"
                    checked={selected || WaitingAppointmentFilters.staff_ids.some((item) => option.name === item.name)}
                  />
                }
              />
            </li>
          )}
          renderInput={(params) => (
            <TextField focused {...params} label="Practitioner" placeholder="Select multiple.." />
          )}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiSelect
          label={t('Appointment Status')}
          value={WaitingAppointmentFilters.type}
          changeHandler={(newValue) => {
            handleFilter({ check: 'type', value: newValue });
          }}
        >
          <MenuItem value="">Choose</MenuItem>
          {/* {statusList.map((item) => (
            <MenuItem value={item}>{item}</MenuItem>
          ))} */}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiDatePicker
          label={t('start_date')}
          maxDate={WaitingAppointmentFilters.end_date}
          inputFormat="dd-MM-yyyy"
          value={WaitingAppointmentFilters.start_date}
          handleChange={(v) => {
            handleFilter({ check: 'start_date', value: v });
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiDatePicker
          label={t('End Date')}
          minDate={WaitingAppointmentFilters.start_date}
          value={WaitingAppointmentFilters.end_date}
          inputFormat="dd-MM-yyyy"
          handleChange={(v) => {
            handleFilter({ check: 'end_date', value: v });
          }}
        />
      </Grid>
      <Grid item xs={12} md={2}>
        <MuiSubmitBtn text={t('filter')} marginLeft="0px" />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Waiting Appointments
          </HeadTitle>
          <Wrapper>
            <Wrapper>
              <IconButton
                sx={{
                  backgroundColor: (t) => (isShowFilter ? t.palette.gray.lighter : ''),
                  color: (t) => (isShowFilter ? t.palette.secondary.main : ''),
                }}
                onClick={() => setIsShowFilter((o) => !o)}
              >
                <FilterAltIcon />
              </IconButton>
              <IconButton
                onClick={() => {
                  if (watch('search') === '') {
                    return;
                  }
                  setValue('search', '');
                  fetchList();
                }}
              >
                <FilterAltOffIcon />
              </IconButton>
              <MuiSubmitBtn
                text="new"
                type="button"
                width="5rem"
                height="2rem"
                textSize="16px"
                startIcon={<AddIcon />}
                onClick={() => {
                  setAddEditShow(true);
                  setMode('add');
                }}
              />
            </Wrapper>
          </Wrapper>
        </TitleWrapper>
        <waitingAppointmentTable
          tableData={tableData || []}
          filters={filters}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
        {addEditShow && (
          <AddEditWaitingApp
            setShow={setAddEditShow}
            show={addEditShow}
            mode={mode}
            setMode={setMode}
            {...{ handleSubmit, control, setValue, watch, reset }}
          />
        )}
      </Box>
    </>
  );
};

export default WaitingAppointmentMain;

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
