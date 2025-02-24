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
  AppointmentCancellationData,
  GetBuSpSubSpAndStaff,
  GetReportBUApi,
  getCreatedApprovedList,
} from '../../../config/ReportsApi';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import { getDateFormate } from '../../../../../constants/helper';
import { handleFiltersAppointmentDailyReport, handleSpSubSpStaff } from '../../../config/ReportsSlice';
import MuiSelect from 'src/components/form/MuiSelect';
import DropDown from '../../../../../components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import AppointmenDailyReportTable from './AppointmenDailyReportTable';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import SearchPatientForFilter from 'src/components/ui/SearchPatientForFilter';
import { GetApptServiceType, GetApptStatus } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';

const AppointmenDailyReport = () => {
  const dispatch = useDispatch();
  const { handleSubmit } = useForm({
    defaultValues: {
      patient_ids: '',
      speciality_ids: [],
      sub_speciality_ids: [],
      staff_ids: [],
      branch_id: '',
      start_date: null,
      end_date: null,
      start_point: 0,
      limit: 10,
      appointment_status: '',
      service_type: '',
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const {
    reportBUList,
    reportSpecialityList,
    reportSubSpecialityList,
    reportDoctorList,
    filtersAppointmentDailyReport,
  } = useSelector((state) => state.ReportsSlice);
  const { apptStatusList, apptServiceTypeList } = useSelector((state) => state.AddUpdateApptSlice);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [tableData, setTableData] = useState([]);
  const [createdByList, setCreatedByList] = useState([]);
  const [isClear, setIsClear] = useState(false);

  const body = {
    branch_id: filtersAppointmentDailyReport.branch_id.id || reportBUList[0]?.id || '',
    speciality_ids: filtersAppointmentDailyReport.speciality_ids || [],
    sub_speciality_ids: filtersAppointmentDailyReport.sub_speciality_id || [],
    staff_ids: filtersAppointmentDailyReport.staff_ids || [],
    patient_ids: [filtersAppointmentDailyReport.patient_ids?.id] || [],
    appointment_status: filtersAppointmentDailyReport.appointment_status || '',
    service_type: filtersAppointmentDailyReport.service_type || '',
    invoice_status: filtersAppointmentDailyReport.invoice_status || 'All',
    start_point: 0,
    limit: rowsPerPage,
    start_date: getDateFormate(filtersAppointmentDailyReport.start_date) || null,
    end_date: getDateFormate(filtersAppointmentDailyReport.end_date) || null,
    created_by_id:
      (filtersAppointmentDailyReport?.created_by_id && filtersAppointmentDailyReport?.created_by_id?.id) || '',
  };

  const handleFilter = (args) => {
    dispatch(handleFiltersAppointmentDailyReport(args));
  };

  const handlePatientName = (newValue) => {
    setIsClear(false);
    // setValue('patient_ids', newValue?.id || '');
    handleFilter({ check: 'patient_ids', value: newValue });
    body.patient_ids = [newValue?.id] || [];
  };

  const fetchList = () => {
    setLoading(true);
    var sdate = filtersAppointmentDailyReport.start_date
      ? getDateFormate(filtersAppointmentDailyReport.start_date)
      : null;
    var edate = filtersAppointmentDailyReport.end_date ? getDateFormate(filtersAppointmentDailyReport.end_date) : null;
    body.branch_id = filtersAppointmentDailyReport.branch_id.id || reportBUList[0]?.id || '';
    body.speciality_ids = filtersAppointmentDailyReport.speciality_ids?.map((item) => item?.id) || [];
    body.sub_speciality_ids = filtersAppointmentDailyReport.sub_speciality_ids?.map((item) => item?.id) || [];
    body.staff_ids = filtersAppointmentDailyReport.staff_ids?.map((item) => item?.id);
    body.patient_ids = filtersAppointmentDailyReport.patient_ids ? [filtersAppointmentDailyReport.patient_ids?.id] : [];
    body.appointment_status = filtersAppointmentDailyReport.appointment_status;
    body.service_type = filtersAppointmentDailyReport.service_type;
    body.invoice_status = filtersAppointmentDailyReport.invoice_status || 'All';
    body.start_date = sdate;
    body.end_date = edate;
    body.created_by_id = filtersAppointmentDailyReport?.created_by_id?.id || '';

    dispatch(AppointmentCancellationData(body))
      .unwrap()
      .then(({ data }) => {
        setTableData(data?.data);
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    dispatch(GetApptServiceType());
    dispatch(GetApptStatus('Appointment Daily Report'));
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

            if (!filtersAppointmentDailyReport?.branch_id) {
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
                  var sdate = filtersAppointmentDailyReport.start_date
                    ? getDateFormate(filtersAppointmentDailyReport.start_date)
                    : null;
                  var edate = filtersAppointmentDailyReport.end_date
                    ? getDateFormate(filtersAppointmentDailyReport.end_date)
                    : null;
                  const body = {
                    speciality_ids: filtersAppointmentDailyReport.speciality_ids?.map((item) => item?.id) || [],
                    sub_speciality_ids: filtersAppointmentDailyReport.sub_speciality_ids?.map((item) => item?.id) || [],
                    staff_ids: filtersAppointmentDailyReport?.staff_ids?.map((item) => item?.id) || [],
                    branch_id: filtersAppointmentDailyReport?.branch_id?.id || buId,
                    patient_ids: filtersAppointmentDailyReport.patient_ids
                      ? [filtersAppointmentDailyReport.patient_ids?.id]
                      : [],
                    appointment_status: filtersAppointmentDailyReport.appointment_status || '',
                    service_type: filtersAppointmentDailyReport.service_type || '',
                    invoice_status: filtersAppointmentDailyReport.invoice_status || 'All',
                    start_point: filtersAppointmentDailyReport.start_point,
                    limit: filtersAppointmentDailyReport.limit,
                    start_date: sdate,
                    end_date: edate,
                    created_by_id: filtersAppointmentDailyReport?.created_by_id?.id || '',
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
    fetchList();
  };

  const handlePerRowsChange = (newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  };

  const downloadExcel = async () => {
    var sdate = filtersAppointmentDailyReport.start_date
      ? getDateFormate(filtersAppointmentDailyReport.start_date)
      : null;
    var edate = filtersAppointmentDailyReport.end_date ? getDateFormate(filtersAppointmentDailyReport.end_date) : null;
    const body = {
      speciality_ids: filtersAppointmentDailyReport.speciality_ids?.map((item) => item?.id) || [],
      sub_speciality_ids: filtersAppointmentDailyReport.sub_speciality_ids?.map((item) => item?.id) || [],
      staff_ids: filtersAppointmentDailyReport?.staff_ids?.map((item) => item?.id) || [],
      branch_id: filtersAppointmentDailyReport?.branch_id.id || '',
      patient_ids: filtersAppointmentDailyReport.patient_ids ? [filtersAppointmentDailyReport.patient_ids?.id] : [],
      appointment_status: filtersAppointmentDailyReport.appointment_status || '',
      service_type: filtersAppointmentDailyReport.service_type || '',
      invoice_status: filtersAppointmentDailyReport.invoice_status || 'All',
      start_point: 0,
      limit: 100000,
      start_date: sdate,
      end_date: edate,
      created_by_id: filtersAppointmentDailyReport?.created_by_id?.id || '',
    };

    dispatch(AppointmentCancellationData(body))
      .unwrap()
      .then(({ data }) => {
        // Flatten the array
        if (data?.success) {
          const flattenedArray =
            data?.data &&
            data?.data?.length > 0 &&
            data?.data?.reduce((result, row) => {
              // Add speciality to the result array
              result.push([
                `APPT - ${row?.appointment_id}` || '-',
                `${row?.patient_mrn || ''} - ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `,
                row?.doctor_name,
                row?.speciality_information?.speciality_name,
                row?.appt_type_information?.name || '-',
                row?.service_type_information?.name || '-',
                moment(row?.appointment_date).format('DD-MM-YYYY') || '-',
                fTimeString(row?.start_time),
                row?.services?.map((i) => i?.english_description).toString() || '-',
                row?.delivery_information?.delivery_number,
                row?.delivery_information?.create_date
                  ? moment(row?.delivery_information?.create_date).format('DD-MM-YYYY')
                  : '-',
                row?.invoice_information?.invoice_number,
                (row?.invoice_information?.receipt_amount || 0) + (row?.invoice_information?.credit_applied || 0),
                row?.invoice_information?.create_date
                  ? moment(row?.invoice_information?.create_date).format('DD-MM-YYYY')
                  : '-',
                row?.invoice_information?.name || '',
                row?.receipt_information?.receipt_number,
                (row?.receipt_information?.paid_amount || 0) + (row?.receipt_information?.advance_amount || 0),
                row?.receipt_information?.create_date
                  ? moment(row?.receipt_information?.create_date).format('DD-MM-YYYY')
                  : '-',
                row?.created_by || '-',
                row?.appt_status_information?.name || '-',
              ]);

              return result;
            }, []);

          handleDownloadXLSX(
            [
              [
                'ID',
                'Patient Name',
                'Practitioner',
                'Department',
                'Type',
                'Service Type',
                'Date',
                'Time',
                'Services',
                'Delivery Number',
                'Delivery Date',
                'Invoice Number',
                'Invoice Amount',
                'Invoice Date',
                'Invoice Created By',
                'Payment Number',
                'Payment Amount',
                'Payment Date',
                'Created By',
                'Status',
              ],

              ...(flattenedArray || []),
            ],
            'AppointmentDailyReport'
          );
        }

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
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          disableClearable={true}
          size="small"
          options={reportBUList}
          getOptionLabel={(option) => option?.name || ''}
          value={filtersAppointmentDailyReport.branch_id}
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
              label={t('branch')}
            />
          )}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          size="small"
          options={createdByList}
          getOptionLabel={(option) => option?.name || ''}
          value={filtersAppointmentDailyReport.created_by_id}
          onChange={(event, newValue) => {
            handleFilter({ check: 'created_by_id', value: newValue });
          }}
          renderInput={(params) => <TextField focused {...params} label={t('created_by')} placeholder={t('select_multiple')} />}
        />
      </Grid>
      {/* <Grid item xs={12} sm={6} md={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} isClear={isClear} />
      </Grid> */}
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <SearchPatientForFilter
          pObj={filtersAppointmentDailyReport?.patient_ids}
          onObjChange={handlePatientName}
          isClear={isClear}
        />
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
          value={filtersAppointmentDailyReport.speciality_ids}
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
                      filtersAppointmentDailyReport.speciality_ids.some(
                        (item) => option.speciality_name === item.speciality_name
                      )
                    }
                  />
                }
              />
            </li>
          )}
          renderInput={(params) => <TextField focused {...params} label={t('speciality')} placeholder={t('select_multiple')} />}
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
          value={filtersAppointmentDailyReport.sub_speciality_ids}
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
                      filtersAppointmentDailyReport.sub_speciality_ids.some((item) => option.name === item.name)
                    }
                  />
                }
              />
            </li>
          )}
          renderInput={(params) => (
            <TextField focused {...params} label={t('sub_speciality')} placeholder={t('select_multiple')} />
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
          value={filtersAppointmentDailyReport.staff_ids}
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
                      selected || filtersAppointmentDailyReport.staff_ids.some((item) => option.name === item.name)
                    }
                  />
                }
              />
            </li>
          )}
          renderInput={(params) => (
            <TextField focused {...params} label={t('practitioner')} placeholder={t('select_multiple')} />
          )}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiSelect
          label={t('appointment_status')}
          value={filtersAppointmentDailyReport.appointment_status}
          changeHandler={(newValue) => {
            handleFilter({ check: 'appointment_status', value: newValue });
          }}
        >
          <MenuItem value="">All</MenuItem>
          {apptStatusList.map((item) => (
            <MenuItem value={item?.id}>{item?.name}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiSelect
          label={t('service_type')}
          name="service_type"
          value={filtersAppointmentDailyReport?.service_type}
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
        <Autocomplete
          size="small"
          options={['All', 'Not Invoiced', 'Invoiced']}
          getOptionLabel={(option) => option || ''}
          value={filtersAppointmentDailyReport.invoice_status}
          onChange={(_, newValue) => {
            handleFilter({ check: 'invoice_status', value: newValue });
          }}
          renderInput={(params) => (
            <TextField focused {...params} label={t('invoice_status')} placeholder={t('select')} />
          )}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={filtersAppointmentDailyReport.start_date}
          // maxDate={filtersAppointmentDailyReport?.end_date}
          onChange={(date) => {
            handleFilter({ check: 'start_date', value: date });
          }}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={filtersAppointmentDailyReport?.end_date}
          // minDate={filtersAppointmentDailyReport?.start_date}
          onChange={(date) => {
            handleFilter({ check: 'end_date', value: date });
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
            {t('appointment_daily_report')}
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem disabled>{t('export_as_pdf')}</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>{t('export_as_excel')}</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <AppointmenDailyReportTable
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

export default AppointmenDailyReport;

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
