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
  Select,
  FormControl,
  InputLabel,
} from '@mui/material';

import React, { useEffect, useState } from 'react';
import GoBack from '../../../../../components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from '../../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import {
  ExportAppointmentSummary,
  AppointmentAnalyticsReportData,
  GetBuSpSubSpAndStaff,
  GetReportBUApi,
} from '../../../config/ReportsApi';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiDatePicker from '../../../../../components/form/MuiDatePicker';
import { getToday, getDateFormate } from '../../../../../constants/helper';
import { useParams } from 'react-router-dom';
import { handleFiltersAppointmentAnalytics, handleSpSubSpStaff } from '../../../config/ReportsSlice';
import DropDown from '../../../../../components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import AppointmentCancellationTable from './AppointmentAnalyticsTable';
import SearchInvoicePatient from 'src/features/billing-new/components/SearchInvoicePatient';
import AppointmentAnalyticsTable from './AppointmentAnalyticsTable';
import moment from 'moment';
import MuiSelect from 'src/components/form/MuiSelect';
import { GetApptServiceType, GetApptStatus } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';

const AppointmentAnalytics = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      speciality_ids: [],
      sub_speciality_ids: [],
      staff_ids: [],
      branch_id: 77,
      start_date: new Date().setMonth(new Date().getMonth() - 1),
      end_date: getToday(),
      start_point: 0,
      limit: 10,
      appointment_status: 'Cancelled',
      interval: 'weekly',
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const {
    reportBUList,
    reportSpecialityList,
    reportSubSpecialityList,
    reportDoctorList,
    // selectedStaff,
    appointmentSummaryList,
    filtersAppointmentAnalytics,
  } = useSelector((state) => state.ReportsSlice);
  const { apptStatusList, apptServiceTypeList } = useSelector((state) => state.AddUpdateApptSlice);
  //   console.log(appointmentSummaryList);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const [tableData, setTableData] = useState([]);

  function getDatesBetween(startDate, endDate, interval) {
    // Parse start and end dates
    var start = new Date(startDate.split('-').reverse().join('-')); // Reformatting to "yyyy-mm-dd" for better parsing
    var end = new Date(endDate.split('-').reverse().join('-'));

    // Initialize array to store intervals
    var intervals = [];

    // Define function to move to the start of next interval
    var moveToNextInterval = function (date, intervalType) {
      if (intervalType === 'weekly') {
        date.setDate(date.getDate() + 7);
      } else if (intervalType === 'monthly') {
        date.setMonth(date.getMonth() + 1);
      } else if (intervalType === 'quarterly') {
        date.setMonth(date.getMonth() + 3);
      } else if (intervalType === 'yearly') {
        date.setFullYear(date.getFullYear() + 1);
      }
    };

    // Iterate over dates from start to end
    for (var intervalStartDate = new Date(start); intervalStartDate <= end; ) {
      // Calculate end date for the interval
      var intervalEndDate = new Date(intervalStartDate);
      if (interval === 'weekly') {
        intervalEndDate.setDate(intervalEndDate.getDate() + 6);
      } else if (interval === 'monthly') {
        intervalEndDate.setMonth(intervalEndDate.getMonth() + 1);
        intervalEndDate.setDate(intervalEndDate.getDate() - 1);
      } else if (interval === 'quarterly') {
        intervalEndDate.setMonth(intervalEndDate.getMonth() + 3);
        intervalEndDate.setDate(intervalEndDate.getDate() - 1);
      } else if (interval === 'yearly') {
        intervalEndDate.setFullYear(intervalEndDate.getFullYear() + 1);
        intervalEndDate.setDate(intervalEndDate.getDate() - 1);
      }

      // Add interval to the array
      intervals.push({
        title:
          interval === 'weekly'
            ? `Week - ${intervalStartDate.getFullYear()}`
            : interval === 'monthly'
              ? `${moment(intervalStartDate).format('MMMM')} - ${intervalStartDate.getFullYear()}`
              : interval === 'yearly'
                ? `Year - ${intervalStartDate.getFullYear()}`
                : interval === 'quarterly'
                  ? `Quarter - ${intervalStartDate.getFullYear()}`
                  : '' + ' ' + (intervals.length + 1) + ' ' + intervalStartDate.getFullYear(),
        start_date: formatDate(intervalStartDate),
        end_date: formatDate(intervalEndDate),
      });

      // Move to the start of next interval
      moveToNextInterval(intervalStartDate, interval);
    }

    return intervals;
  }

  function formatDate(date) {
    var day = date.getDate();
    var month = date.getMonth() + 1; // Month is 0-based
    var year = date.getFullYear();
    return `${day < 10 ? '0' + day : day}-${month < 10 ? '0' + month : month}-${year}`;
  }

  const body = {
    type: filtersAppointmentAnalytics?.type, //speciality , practitioner,
    service_type: filtersAppointmentAnalytics?.service_type,

    speciality_ids: filtersAppointmentAnalytics.speciality_ids?.map((item) => item?.id) || [],
    sub_speciality_ids: filtersAppointmentAnalytics.sub_speciality_ids?.map((item) => item?.id) || [],
    staff_ids: filtersAppointmentAnalytics?.staff_ids?.map((item) => item?.id) || [],

    branch_id: filtersAppointmentAnalytics?.branch_id?.id || reportBUList[0]?.id || '',
    appointment_status: filtersAppointmentAnalytics.appointment_status || '',
    range: getDatesBetween(
      getDateFormate(filtersAppointmentAnalytics?.start_date),
      getDateFormate(filtersAppointmentAnalytics?.end_date),
      filtersAppointmentAnalytics.interval
    ),
  };

  const fetchList = () => {
    setLoading(true);

    body.type = filtersAppointmentAnalytics.type; //speciality , practitioner;
    body.service_type = filtersAppointmentAnalytics.service_type;
    body.branch_id = filtersAppointmentAnalytics.branch_id?.id || reportBUList[0]?.id || '';
    body.speciality_ids = filtersAppointmentAnalytics.speciality_ids?.map((item) => item?.id) || [];
    body.sub_speciality_ids = filtersAppointmentAnalytics.sub_speciality_ids?.map((item) => item?.id) || [];
    body.staff_ids = filtersAppointmentAnalytics?.staff_ids?.map((item) => item?.id) || [];
    body.appointment_status = filtersAppointmentAnalytics.appointment_status || '';
    body.range = getDatesBetween(
      getDateFormate(filtersAppointmentAnalytics?.start_date),
      getDateFormate(filtersAppointmentAnalytics?.end_date),
      filtersAppointmentAnalytics.interval
    );
    dispatch(AppointmentAnalyticsReportData(body))
      .unwrap()
      .then(({ data }) => {
        setTableData(data.data);
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    dispatch(GetApptServiceType());
    dispatch(GetApptStatus('Appointment Analytics'));
    if (userData?.id) {
      setLoading(true);
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            var buId = data?.data[0]?.id;

            if (!filtersAppointmentAnalytics?.branch_id) {
              handleFilter({ check: 'branch_id', value: data?.data[0] });
            }
            console.log('data?.data[0]', data?.data[0]);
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
                    type: filtersAppointmentAnalytics.type, //speciality , practitioner,
                    service_type: filtersAppointmentAnalytics.service_type,

                    speciality_ids: filtersAppointmentAnalytics.speciality_ids?.map((item) => item?.id) || [],
                    sub_speciality_ids: filtersAppointmentAnalytics.sub_speciality_ids?.map((item) => item?.id) || [],
                    staff_ids: filtersAppointmentAnalytics?.staff_ids?.map((item) => item?.id) || [],

                    branch_id: filtersAppointmentAnalytics?.branch_id?.id || buId || '',
                    appointment_status: filtersAppointmentAnalytics.appointment_status || '',
                    range: getDatesBetween(
                      getDateFormate(filtersAppointmentAnalytics?.start_date),
                      getDateFormate(filtersAppointmentAnalytics?.end_date),
                      filtersAppointmentAnalytics.interval
                    ),
                  };
                  dispatch(AppointmentAnalyticsReportData(body))
                    .unwrap()
                    .then(({ data }) => {
                      setTableData(data.data);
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
    body.type = filtersAppointmentAnalytics.type; //speciality , practitioner;
    body.service_type = filtersAppointmentAnalytics.service_type;
    body.branch_id = filtersAppointmentAnalytics.branch_id?.id || reportBUList[0]?.id || '';
    body.speciality_ids = filtersAppointmentAnalytics.speciality_ids?.map((item) => item?.id) || [];
    body.sub_speciality_ids = filtersAppointmentAnalytics.sub_speciality_ids?.map((item) => item?.id) || [];
    body.staff_ids = filtersAppointmentAnalytics?.staff_ids?.map((item) => item?.id) || [];
    body.appointment_status = filtersAppointmentAnalytics.appointment_status || '';
    body.range = getDatesBetween(
      getDateFormate(filtersAppointmentAnalytics?.start_date),
      getDateFormate(filtersAppointmentAnalytics?.end_date),
      filtersAppointmentAnalytics.interval
    );
    dispatch(AppointmentAnalyticsReportData(body))
      .unwrap()
      .then(async ({ data }) => {
        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
            const arr = [row?.name];
            row?.analytics_report.map((item) => {
              arr.push(item?.count);
            });
            result.push(arr || []);
            return result;
          }, []);

        const header = ['Practitioner'];
        data?.data[0].analytics_report.map((v, i) => {
          header.push(v.title + ' ' + (i + 1));
        });

        await handleDownloadXLSX([header, ...(flattenedArray || [])], 'AppointmentSummaryList');
      });
  };

  const handleFilter = (args) => {
    dispatch(handleFiltersAppointmentAnalytics(args));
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
          options={reportBUList || []}
          getOptionLabel={(option) => option?.name || ''}
          value={filtersAppointmentAnalytics.branch_id}
          onChange={(_, newValue) => {
            console.log('newValue', newValue);
            handleFilter({ check: 'branch_id', value: newValue });

            dispatch(GetBuSpSubSpAndStaff(newValue?.id))
              .unwrap()
              .then(({ data }) => {
                const doctorArr = [];
                const doctorSet = [];

                data?.data?.forEach((value) => {
                  value?.sub_specialities.forEach((val) => {
                    val?.doctorInfo.forEach((item) => {
                      if (!doctorSet.includes(item.id)) {
                        doctorArr.push(item);
                        doctorSet.push(item.id);
                      }
                    });
                  });
                });

                if (data?.success) {
                  dispatch(
                    handleSpSubSpStaff({
                      check: 'sp',
                      newData: data.data,
                    })
                  );
                  dispatch(
                    handleSpSubSpStaff({
                      check: 'anltcDoc',
                      newData: doctorArr,
                    })
                  );
                }
              });
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              InputLabelProps={{
                shrink: true,
              }}
              label={t('Branch')}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <FormControl sx={{ minWidth: '100%' }}>
          <InputLabel>Type</InputLabel>
          <InputLabel htmlFor="type-select">Type</InputLabel>
          <Select
            size="small"
            label={'Type'}
            id="type-select"
            value={filtersAppointmentAnalytics.type}
            onChange={(e) => handleFilter({ check: 'type', value: e.target.value })}
          >
            <MenuItem value="practitioner">Healthcare practitioner</MenuItem>
            <MenuItem value="speciality">Medical Department</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          multiple
          limitTags={1}
          size="small"
          fullWidth
          sx={insuranceStyle}
          options={reportSpecialityList}
          disableCloseOnSelect={true}
          getOptionLabel={(option) => option?.speciality_name}
          value={filtersAppointmentAnalytics.speciality_ids}
          onChange={(e, newValue) => {
            // console.log('newValue', newValue)
            const supSpArr = [];
            handleFilter({
              check: 'speciality_ids',
              value: newValue,
            });
            newValue.length > 0 &&
              newValue.map(({ sub_specialities }) => {
                sub_specialities.length > 0 &&
                  sub_specialities.map((value) => {
                    supSpArr.push(value);
                  });
              });

            const uniqueValues = new Set();

            handleFilter({
              check: 'sub_speciality_ids',
              value:
                supSpArr.filter((item) => {
                  const value = item['name'];
                  if (uniqueValues.has(value)) {
                    return false;
                  } else {
                    uniqueValues.add(value);
                    return true;
                  }
                }) || [],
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
                      filtersAppointmentAnalytics.speciality_ids.some(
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
      {/* <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={2}
          size="small"
          fullWidth
          options={reportSubSpecialityList}
          disableCloseOnSelect={true}
          getOptionLabel={(option) => option?.name}
          value={filtersAppointmentAnalytics.sub_speciality_ids}
          onChange={(_, newValue) => {
            handleFilter({ check: 'sub_speciality_ids', value: newValue });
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
                      selected ||
                      filtersAppointmentAnalytics.sub_speciality_ids.some((item) => option.name === item.name)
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
      </Grid> */}
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={1}
          size="small"
          options={reportDoctorList}
          disableCloseOnSelect={true}
          getOptionLabel={(option) => option?.name}
          value={filtersAppointmentAnalytics.staff_ids}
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
                    checked={
                      selected || filtersAppointmentAnalytics.staff_ids.some((item) => option.name === item.name)
                    }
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
      {/* <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiAutoComplete
          label={t('appointment_status')}
          name="appointment_status"
          list={apptStatusList}
          getOptionLabel={(option) => option?.name || ''}
          inputValue={filtersAppointmentAnalytics?.appointment_status}
          changehandler={(newValue) => handleFilter({ check: 'appointment_status', value: newValue })}
        />
      </Grid> */}
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiSelect
          label={t('appointment_status')}
          name="appointment_status"
          value={filtersAppointmentAnalytics?.appointment_status}
          changeHandler={(newValue) => handleFilter({ check: 'appointment_status', value: newValue })}
        >
          <MenuItem value="">All</MenuItem>
          {apptStatusList.map((item) => (
            <MenuItem value={item?.id}>{item?.name}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiSelect
          label={t('Service Type')}
          name="service_type"
          value={filtersAppointmentAnalytics?.service_type}
          changeHandler={(newValue) => {
            handleFilter({ check: 'service_type', value: newValue });
          }}
        >
          <MenuItem value="">Choose</MenuItem>
          {apptServiceTypeList.map((item) => (
            <MenuItem value={item?.id}>{item?.name}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <FormControl sx={{ minWidth: '100%' }}>
          <InputLabel htmlFor="interval-select">Interval</InputLabel>
          <Select
            label={'Interval'}
            size="small"
            value={filtersAppointmentAnalytics.interval}
            onChange={(e) => {
              handleFilter({ check: 'interval', value: e.target.value });
            }}
            id="interval-select"
          >
            <MenuItem value="weekly">Weekly</MenuItem>
            <MenuItem value="monthly">Monthly</MenuItem>
            <MenuItem value="quarterly">Quarterly</MenuItem>
            <MenuItem value="yearly">Yearly</MenuItem>
          </Select>
        </FormControl>
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiDatePicker
          label={t('start_date')}
          maxDate={filtersAppointmentAnalytics.end_date}
          inputFormat="dd-MM-yyyy"
          value={filtersAppointmentAnalytics.start_date}
          handleChange={(v) => {
            handleFilter({ check: 'start_date', value: v });
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiDatePicker
          label={t('End Date')}
          minDate={filtersAppointmentAnalytics.start_date}
          value={filtersAppointmentAnalytics.end_date}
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
            Appointment Analytics
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              {/* <MenuItem>Export as pdf</MenuItem> */}
              <MenuItem onClick={() => downloadExcel()}>Export as excel</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <AppointmentAnalyticsTable
          tableData={tableData || []}
          filters={filters}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
      </Box>
    </>
  );
};

export default AppointmentAnalytics;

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

export const appointmentStatusList = [
  'Scheduled',
  'Confirmed',
  'No Show',
  'Arrived',
  'In Progress',
  'Completed',
  'Cancelled',
];
const serviceTypeList = [
  'Consultation',
  'Free Consultation',
  'Treatment',
  'Free Treatment',
  'Functional',
  'Home care',
  'Yoga',
  'Pilates',
  'Splint',
];
