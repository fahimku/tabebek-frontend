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
import React, { useEffect, useState } from 'react';
import GoBack from '../../../../../components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from '../../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import {
  ExportAppointmentSummary,
  AppointmentCancellationData,
  GetBuSpSubSpAndStaff,
  GetReportBUApi,
  getCreatedApprovedList,
} from '../../../config/ReportsApi';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiDatePicker from '../../../../../components/form/MuiDatePicker';
import { getToday, getDateFormate } from '../../../../../constants/helper';
import { useParams } from 'react-router-dom';
import { handleFiltersAppointmentCancelationReport, handleSpSubSpStaff } from '../../../config/ReportsSlice';
import DropDown from '../../../../../components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import AppointmentCancellationTable from './AppointmenCancellationTable';
import SearchInvoicePatient from 'src/features/billing-new/components/SearchInvoicePatient';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import DatePicker from 'react-datepicker';

const AppointmentCancellation = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues:
      // {
      //   business_unit_id: null,
      //   start_point: 0,
      //   limit: 10,
      //   type: '',
      //   status: '',
      //   service_type: '',
      //   start_date: getToday(),
      //   end_date: getToday(),
      // }

      {
        patient_ids: '',
        speciality_ids: [],
        sub_speciality_ids: [],
        staff_ids: [],
        branch_id: 77,
        start_date: getToday(),
        end_date: getToday(),
        start_point: 0,
        limit: 10,
        appointment_status: 'Cancelled',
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
    filtersAppointmentCancelationReport,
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
  const [createdByList, setCreatedByList] = useState([]);
  const [isClear, setIsClear] = useState(false);

  const body = {
    branch_id: filtersAppointmentCancelationReport.branch_id.id || reportBUList[0]?.id || '',
    speciality_ids: filtersAppointmentCancelationReport.speciality_ids || [],
    sub_speciality_ids: filtersAppointmentCancelationReport.sub_speciality_id || [],
    staff_ids: filtersAppointmentCancelationReport.staff_ids || [],
    patient_ids: [filtersAppointmentCancelationReport.patient_ids] || [],
    appointment_status: 'Cancelled',
    start_point: 0,
    limit: rowsPerPage,
    start_date: getDateFormate(filtersAppointmentCancelationReport.start_date) || getDateFormate(getToday()),
    end_date: getDateFormate(filtersAppointmentCancelationReport.end_date) || getDateFormate(getToday()),
    created_by_id:
      (filtersAppointmentCancelationReport?.created_by_id && filtersAppointmentCancelationReport?.created_by_id?.id) ||
      '',
  };
  const handleFilter = (args) => {
    dispatch(handleFiltersAppointmentCancelationReport(args));
  };

  const handlePatientName = (newValue) => {
    setIsClear(false);
    // setValue('patient_ids', newValue?.id || '');
    handleFilter({ check: 'patient_ids', value: newValue?.id });
    body.patient_ids = [newValue?.id] || [];
  };
  const fetchList = () => {
    setLoading(true);

    body.branch_id = filtersAppointmentCancelationReport.branch_id.id || reportBUList[0]?.id || '';
    body.speciality_ids = filtersAppointmentCancelationReport.speciality_ids?.map((item) => item?.id) || [];
    body.sub_speciality_ids = filtersAppointmentCancelationReport.sub_speciality_ids?.map((item) => item?.id) || [];
    body.staff_ids = filtersAppointmentCancelationReport.staff_ids?.map((item) => item?.id);
    body.patient_ids = filtersAppointmentCancelationReport.patient_ids
      ? [filtersAppointmentCancelationReport.patient_ids]
      : [];
    body.appointment_status = 'Cancelled';
    body.start_date = getDateFormate(filtersAppointmentCancelationReport.start_date) || getDateFormate(getToday());
    body.end_date = getDateFormate(filtersAppointmentCancelationReport.end_date) || getDateFormate(getToday());
    (body.created_by_id =
      (filtersAppointmentCancelationReport?.created_by_id && filtersAppointmentCancelationReport?.created_by_id?.id) ||
      ''),
      dispatch(AppointmentCancellationData(body))
        .unwrap()
        .then(({ data }) => {
          setTableData(data.data);
          setTotalRows(data?.total_rows);
          setLoading(false);
        });
  };

  useEffect(() => {
    dispatch(getCreatedApprovedList({ type: '', module: 'appointment' }))
      .unwrap()
      .then(({ data }) => {
        setCreatedByList(data?.data);
      });
    if (userData?.id) {
      setLoading(true);
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            var buId = data?.data[0]?.id;

            if (!filtersAppointmentCancelationReport?.branch_id) {
              handleFilter({ check: 'branch_id', value: data?.data[0] });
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
                    speciality_ids: filtersAppointmentCancelationReport.speciality_ids?.map((item) => item?.id) || [],
                    sub_speciality_ids:
                      filtersAppointmentCancelationReport.sub_speciality_ids?.map((item) => item?.id) || [],
                    staff_ids: filtersAppointmentCancelationReport?.staff_ids?.map((item) => item?.id) || [],
                    branch_id: filtersAppointmentCancelationReport?.branch_id.id || buId,
                    patient_ids: filtersAppointmentCancelationReport.patient
                      ? [filtersAppointmentCancelationReport.patient]
                      : [],
                    appointment_status: 'Cancelled',
                    start_point: filtersAppointmentCancelationReport.start_point,
                    limit: filtersAppointmentCancelationReport.limit,
                    start_date: getDateFormate(filtersAppointmentCancelationReport.start_date),
                    end_date: getDateFormate(filtersAppointmentCancelationReport.end_date),
                    created_by_id:
                      (filtersAppointmentCancelationReport?.created_by_id &&
                        filtersAppointmentCancelationReport?.created_by_id?.id) ||
                      '',
                  };

                  dispatch(AppointmentCancellationData(body))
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
          value={filtersAppointmentCancelationReport.branch_id}
          InputLabelProps={{
            shrink: true,
          }}
          onChange={(event, newValue) => {
            handleFilter({ check: 'branch_id', value: newValue });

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
        <Autocomplete
          size="small"
          options={createdByList}
          getOptionLabel={(option) => option?.name || ''}
          value={filtersAppointmentCancelationReport.created_by_id}
          onChange={(event, newValue) => {
            handleFilter({ check: 'created_by_id', value: newValue });
          }}
          renderInput={(params) => <TextField focused {...params} label={t('Created By')} placeholder="Select..." />}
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
          value={filtersAppointmentCancelationReport.speciality_ids}
          onChange={(e, newValue) => {
            handleFilter({
              check: 'speciality_ids',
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
                      filtersAppointmentCancelationReport.speciality_ids.some(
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
          value={filtersAppointmentCancelationReport.sub_speciality_ids}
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
                      filtersAppointmentCancelationReport.sub_speciality_ids.some((item) => option.name === item.name)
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
          value={filtersAppointmentCancelationReport.staff_ids}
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
                      selected ||
                      filtersAppointmentCancelationReport.staff_ids.some((item) => option.name === item.name)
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

      <Grid item xs={6} md={3}>
        <CustomDatePicker label={t('Start Date')}>
          <DatePicker
            selected={filtersAppointmentCancelationReport.start_date}
            maxDate={filtersAppointmentCancelationReport?.end_date}
            onChange={(date) => {
              handleFilter({ check: 'start_date', value: date });
            }}
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            isClearable
            className="custom-date-picker"
          />
        </CustomDatePicker>
      </Grid>

      <Grid item xs={6} md={3}>
        <CustomDatePicker label={t('End Date')}>
          <DatePicker
            selected={filtersAppointmentCancelationReport?.end_date}
            minDate={filtersAppointmentCancelationReport?.start_date}
            onChange={(date) => {
              handleFilter({ check: 'end_date', value: date });
            }}
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            isClearable
            className="custom-date-picker"
          />
        </CustomDatePicker>
      </Grid>
      <Grid item xs={12} md={2}>
        <MuiSubmitBtn text={t('filter')} marginLeft="0px" />
      </Grid>
    </Grid>
  );

  const downloadExcel = async () => {
    const body = {
      speciality_ids: filtersAppointmentCancelationReport.speciality_ids?.map((item) => item?.id) || [],
      sub_speciality_ids: filtersAppointmentCancelationReport.sub_speciality_ids?.map((item) => item?.id) || [],
      staff_ids: filtersAppointmentCancelationReport?.staff_ids?.map((item) => item?.id) || [],
      branch_id: filtersAppointmentCancelationReport?.branch_id.id || '',
      patient_ids: filtersAppointmentCancelationReport.patient_ids
        ? [filtersAppointmentCancelationReport.patient_ids]
        : [],
      appointment_status: 'Cancelled',
      // start_point: filtersAppointmentCancelationReport.start_point,
      start_point: 0,
      // limit: filtersAppointmentCancelationReport.limit,
      limit: 100000,
      start_date: getDateFormate(filtersAppointmentCancelationReport.start_date),
      end_date: getDateFormate(filtersAppointmentCancelationReport.end_date),
      created_by_id:
        (filtersAppointmentCancelationReport?.created_by_id &&
          filtersAppointmentCancelationReport?.created_by_id?.id) ||
        '',
    };

    dispatch(AppointmentCancellationData(body))
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array

        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
            // Add speciality to the result array
            result.push([
              row?.appointment_id || '-',

              `${row?.patient_mrn || ''} - ${row?.first_name || ''} ${row?.family_name || ''}`,
              row?.appointment_type || '-',

              row?.duration || '-',

              row?.doctor_name,
              row?.speciality_information?.speciality,

              row?.speciality_information?.sub_speciality,

              moment(row?.appointment_date).format('DD-MM-YYYY') || '-',

              fTimeString(row?.start_time) || '-',

              row?.cancellation_information?.cancelled_by,

              row?.cancellation_information?.cancel_date.split(' ')[0],
              row?.cancellation_information?.reason || '-',

              row?.cancellation_information?.comment || '-',
              row?.appointment_status || '-',
              row?.created_by || '-',
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            [
              'Appointment ID',
              'Patient Name',
              'Appointment Type',
              'Duration',
              'Doctor',
              'Speciality',
              'Sub Speciality',
              'Appointment Date',
              'Appointment Time',
              'Cancelled By',
              'Cancelled Date',
              'Cancelled Reason',
              'Cancelled Comment',
              'Status',
              'Created By',
            ],
            ...(flattenedArray || []),
          ],
          'AppointmentCancellationReport'
        );
      });
  };

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Appointment Cancellation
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
        <AppointmentCancellationTable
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

export default AppointmentCancellation;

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
