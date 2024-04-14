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
import { handleSpSubSpStaff } from '../../../config/ReportsSlice';
import DropDown from '../../../../../components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import AppointmentCancellationTable from './AppointmentAnalyticsTable';
import SearchInvoicePatient from 'src/features/billing-new/components/SearchInvoicePatient';
import AppointmentAnalyticsTable from './AppointmentAnalyticsTable';
import moment from 'moment';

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
  } = useSelector((state) => state.ReportsSlice);
  //   console.log(appointmentSummaryList);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [selectedStaff, setSelectedStaff] = useState([]);
  const [speciality, setSpeciality] = useState([]);
  const [subSpeciality, setSubSpeciality] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [isClear, setIsClear] = useState(false);
  // const [interval, setInterval] = useState('weekly');

  const generateSlots = () => {
    if (!watch('start_date') || !watch('end_date') || !watch('interval')) return;

    const startDate = moment(watch('start_date'), 'DD-MM-YYYY').startOf('isoWeek'); // Start from the beginning of the first week
    const endDate = moment(watch('end_date'), 'DD-MM-YYYY').endOf('isoWeek'); // End at the end of the last week
    console.log('startDate', startDate.format('YYYY-MM-DD'), 'endDate', endDate.format('YYYY-MM-DD'));

    const generatedSlots = [];

    let currentDate = moment(startDate);
    while (currentDate <= endDate) {
      const endOfWeek = moment(currentDate).endOf('isoWeek');
      const weekStart = moment(currentDate).startOf('isoWeek');
      generatedSlots.push({
        title: `Week ${weekStart.isoWeek()} ${weekStart.year()}`,
        start_date: weekStart.format('YYYY-MM-DD'),
        end_date: endOfWeek.format('YYYY-MM-DD'),
      });
      currentDate = moment(endOfWeek).add(1, 'day');
    }

    return generatedSlots;
  };

  const body = {
    type: 'speciality',
    service_type: '',
    branch_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
    speciality_ids: watch('speciality_id') || [],
    sub_speciality_ids: watch('sub_speciality_id') || [],
    staff_ids: [],
    appointment_status: 'Cancelled',
    start_point: 0,
    limit: rowsPerPage,
    range: generateSlots() || [],
    start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
    end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
  };

  const fetchList = () => {
    setLoading(true);
    generateSlots();
    body.branch_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
    body.service_type = '';
    body.type = 'speciality';
    body.speciality_ids = speciality?.map((item) => item?.id) || [];
    body.sub_speciality_ids = subSpeciality?.map((item) => item?.id) || [];
    body.staff_ids = selectedStaff?.map((item) => item?.id);
    body.range = generateSlots() || [];

    dispatch(AppointmentAnalyticsReportData(body))
      .unwrap()
      .then(({ data }) => {
        setTableData(data.data);
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (userData?.id) {
      setLoading(true);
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
                speciality_ids: speciality?.map((item) => item?.id) || [],
                sub_speciality_ids: subSpeciality?.map((item) => item?.id) || [],
                staff_ids: selectedStaff?.map((item) => item?.id) || [],
                branch_id: buId,
                appointment_status: 'Cancelled',
                start_point: 0,
                limit: 10,
                range: generateSlots() || [],
                service_type: '',
                type: 'speciality',
                // start_date: getDateFormate(getToday()),
                // end_date: getDateFormate(getToday()),
              };

              dispatch(AppointmentAnalyticsReportData(body))
                .unwrap()
                .then(({ data }) => {
                  setTableData(data.data);
                  setTotalRows(data?.total_rows);
                  setLoading(false);
                });
            });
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
    body.branch_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
    body.sub_speciality_ids = speciality?.map((item) => item?.id) || [];
    body.sub_speciality_idS = subSpeciality?.map((item) => item?.id) || [];
    body.staff_ids = selectedStaff?.map((item) => item?.id);
    // body.start_date = getDateFormate(watch('start_date')) || getDateFormate(getToday());
    // body.end_date = getDateFormate(watch('end_date')) || getDateFormate(getToday());
    body.range = generateSlots() || [];

    dispatch(ExportAppointmentSummary(body));

    // Flatten the array

    // const flattenedArray =
    //   appointmentSummaryList?.data &&
    //   appointmentSummaryList?.data?.length > 0 &&
    //   appointmentSummaryList?.data?.reduce((result, row) => {
    //     // Add speciality to the result array
    //     result.push([
    //       row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-',
    //       row?.first_name || '' + row?.middle_name || '' + row?.family_name || '',
    //       row?.doctor || '-',
    //       row?.receipt_number || '-',
    //       row?.business_unit_name || '-',
    //       row?.patient_mrn || '-',
    //       row?.patient_information?.iqama_id_no || '-',
    //       row?.receipt_type || '-',
    //       getSection(row) || '-',
    //       getRcptAmount(row) || '-',
    //       getPmntMethod(row) || '-',
    //       getPmntRefNo(row) || '-',
    //       row?.created_by,
    //     ]);

    //     return result;
    //   }, []);

    // await handleDownloadXLSX(
    //   [
    //     [
    //       'Date',
    //       'Patient Name',
    //       'Doctor',
    //       'Speciality',
    //       'Sub Speciality',
    //       'Appt Date',
    //       'Appt Time',
    //       'Status Time',
    //       'Cancelled Time',
    //       'Cancelled Reason',
    //       'Delete Date',
    //       'Delete Comment',
    //       'Create By',
    //     ],
    //     ...(flattenedArray || []),
    //   ],
    //   'AppointmentSummaryList'
    // );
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

      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          multiple
          sx={insuranceStyle}
          limitTags={2}
          size="small"
          fullWidth
          options={reportSpecialityList}
          disableCloseOnSelect={true}
          getOptionLabel={(option) => option?.speciality_name}
          value={speciality}
          onChange={(_, newValue) => {
            setSpeciality(newValue);
          }}
          renderTags={(tagValue, getTagProps) =>
            tagValue
              ?.slice(0, 2)
              ?.map((option, index) => <Chip {...getTagProps({ index })} label={option.speciality_name} />)
          }
          renderOption={(props, option, { selected }) => (
            <li {...props}>
              <FormControlLabel label={option.speciality_name} control={<Checkbox size="sm" checked={selected} />} />
            </li>
          )}
          renderInput={(params) => <TextField focused {...params} label="Speciality" placeholder="Select multiple.." />}
        />

        {/* <MuiAutoComplete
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
        /> */}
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
          value={subSpeciality}
          onChange={(_, newValue) => {
            setSubSpeciality(newValue);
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
          value={selectedStaff}
          onChange={(_, newValue) => {
            setSelectedStaff((o) => {
              return newValue;
            });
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

      <Grid item xs={12} sm={6} md={3} xl={2}>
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
      <Grid item xs={12} sm={6} md={3} xl={2}>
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
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <FormControl sx={{ minWidth: '100%' }}>
          {/* <InputLabel>Interval</InputLabel> */}
          <Select size="small" value={watch('interval')} onChange={(e) => setValue('interval', e.target.value)}>
            <MenuItem value="weekly">Weekly</MenuItem>
            <MenuItem value="monthly">Monthly</MenuItem>
            <MenuItem value="quarterly">Quarterly</MenuItem>
            <MenuItem value="yearly">Yearly</MenuItem>
          </Select>
        </FormControl>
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

{
  /* <Grid item xs={12}>
  {appointmentSummaryList?.total_rows !== 0 ? (
    <>
      <MuiTable headlist={Titles}>
        {appointmentSummaryList?.data?.map((item, index) => (
          <TableRow key={item?.id}>
            <TableCell>{item?.appointment_create_date}</TableCell>
            <TableCell>{item?.patient_mrn}</TableCell>
            <TableCell>{item?.patient_name}</TableCell>
            <TableCell>{item?.doctor_name}</TableCell>
            <TableCell>{item?.speciality}</TableCell>
            <TableCell>{item?.sub_speciality}</TableCell>
            <TableCell>{item?.appointment_date}</TableCell>
            <TableCell>{item?.start_time}</TableCell>
            <TableCell>{item?.appointment_status}</TableCell>
            <TableCell></TableCell>
            <TableCell></TableCell>
            <TableCell>{item?.cancelled_time}</TableCell>
            <TableCell>{item?.cancel_reason}</TableCell>
            <TableCell>{item?.deleted_date}</TableCell>
            <TableCell>{item?.delete_reason}</TableCell>
            <TableCell>{item?.delete_comments}</TableCell>
            <TableCell>{item?.created_by_name}</TableCell>
          </TableRow>
        ))}
      </MuiTable>
      <MuiPagination
        page={page1}
        rowsPerPage={rowsPerPage1}
        setPage={setPage1}
        setRowsPerPage={setRowsPerPage1}
        label={t('appointment reports per page')}
        count={appointmentSummaryList?.total_rows}
      />
    </>
  ) : (
    <NoData value={t('summary')} />
  )}
</Grid>; */
}
