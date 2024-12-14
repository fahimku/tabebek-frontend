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
  GetBuSpSubSpAndStaff,
  GetReportBUApi,
  AllAppointmentsData,
  getCreatedApprovedList,
} from '../../../config/ReportsApi';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import { getToday, getDateFormate } from '../../../../../constants/helper';
import { handleFiltersAllAppointmentReport, handleSpSubSpStaff } from '../../../config/ReportsSlice';
import MuiSelect from '../../../../../components/form/MuiSelect';
import DropDown from '../../../../../components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import AllAppointmenReportTable from './AllAppointmenReportTable';
import SearchInvoicePatient from 'src/features/billing-new/components/SearchInvoicePatient';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { GetApptServiceType, GetApptStatus } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';

const AllAppointmenReport = () => {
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
  const { reportBUList, reportSpecialityList, reportSubSpecialityList, reportDoctorList, filtersAllAppointmentReport } =
    useSelector((state) => state.ReportsSlice);
  const { apptStatusList, apptServiceTypeList } = useSelector((state) => state.AddUpdateApptSlice);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [tableData, setTableData] = useState([]);
  const [createdByList, setCreatedByList] = useState([]);
  const [isClear, setIsClear] = useState(false);

  const body = {
    branch_id: filtersAllAppointmentReport.branch_id.id || reportBUList[0]?.id || '',
    speciality_ids: filtersAllAppointmentReport.speciality_ids || [],
    sub_speciality_ids: filtersAllAppointmentReport.sub_speciality_id || [],
    staff_ids: filtersAllAppointmentReport.staff_ids || [],
    patient_ids: [filtersAllAppointmentReport.patient_ids] || [],
    appointment_status: filtersAllAppointmentReport.appointment_status || '',
    start_point: 0,
    limit: rowsPerPage,
    service_type: filtersAllAppointmentReport?.service_type,
    start_date: getDateFormate(filtersAllAppointmentReport.start_date) || null,
    end_date: getDateFormate(filtersAllAppointmentReport.end_date) || null,
  };

  const handlePatientName = (newValue) => {
    setIsClear(false);
    // setValue('patient_ids', newValue?.id || '');
    handleFilter({ check: 'patient_ids', value: newValue?.id });
    body.patient_ids = [newValue?.id] || [];
  };

  const fetchList = () => {
    setLoading(true);
    var sdate = filtersAllAppointmentReport.start_date ? getDateFormate(filtersAllAppointmentReport.start_date) : null;
    var edate = filtersAllAppointmentReport.end_date ? getDateFormate(filtersAllAppointmentReport.end_date) : null;

    body.branch_id = filtersAllAppointmentReport.branch_id.id || reportBUList[0]?.id || '';
    body.speciality_ids = filtersAllAppointmentReport.speciality_ids?.map((item) => item?.id) || [];
    body.sub_speciality_ids = filtersAllAppointmentReport.sub_speciality_ids?.map((item) => item?.id) || [];
    body.staff_ids = filtersAllAppointmentReport.staff_ids?.map((item) => item?.id);
    body.patient_ids = filtersAllAppointmentReport.patient_ids ? [filtersAllAppointmentReport.patient_ids] : [];
    body.appointment_status = filtersAllAppointmentReport.appointment_status;
    body.service_type = filtersAllAppointmentReport.service_type || '';
    body.start_date = sdate;
    body.end_date = edate;
    body.created_by_id = filtersAllAppointmentReport?.created_by_id?.id || '';

    dispatch(AllAppointmentsData(body))
      .unwrap()
      .then(({ data }) => {
        setTableData(data?.data);
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    dispatch(GetApptServiceType());
    dispatch(GetApptStatus('All Appointments Report'));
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

            if (!filtersAllAppointmentReport?.branch_id) {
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
                  var sdate = filtersAllAppointmentReport.start_date
                    ? getDateFormate(filtersAllAppointmentReport.start_date)
                    : null;
                  var edate = filtersAllAppointmentReport.end_date
                    ? getDateFormate(filtersAllAppointmentReport.end_date)
                    : null;
                  const body = {
                    speciality_ids: filtersAllAppointmentReport.speciality_ids?.map((item) => item?.id) || [],
                    sub_speciality_ids: filtersAllAppointmentReport.sub_speciality_ids?.map((item) => item?.id) || [],
                    staff_ids: filtersAllAppointmentReport?.staff_ids?.map((item) => item?.id) || [],
                    branch_id: filtersAllAppointmentReport?.branch_id?.id || buId,
                    patient_ids: filtersAllAppointmentReport.patient ? [filtersAllAppointmentReport.patient] : [],
                    appointment_status: filtersAllAppointmentReport.appointment_status || '',
                    created_by_id: filtersAllAppointmentReport?.created_by_id?.id || '',
                    start_point: filtersAllAppointmentReport.start_point,
                    limit: filtersAllAppointmentReport.limit,
                    service_type: filtersAllAppointmentReport.service_type || '',
                    start_date: sdate,
                    end_date: edate,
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

  const handlePkgArr = (row) => {
    var name = [];
    var codeArr = [];
    row?.package_information?.map((i) => {
      name.push(i?.english_description);
      codeArr.push(`Pkg - ${i?.code}`);
    });
    return {
      name,
      codeArr,
    };
  };

  const downloadExcel = async () => {
    var sdate = filtersAllAppointmentReport.start_date ? getDateFormate(filtersAllAppointmentReport.start_date) : null;
    var edate = filtersAllAppointmentReport.end_date ? getDateFormate(filtersAllAppointmentReport.end_date) : null;

    const body = {
      speciality_ids: filtersAllAppointmentReport.speciality_ids?.map((item) => item?.id) || [],
      sub_speciality_ids: filtersAllAppointmentReport.sub_speciality_ids?.map((item) => item?.id) || [],
      staff_ids: filtersAllAppointmentReport?.staff_ids?.map((item) => item?.id) || [],
      branch_id: filtersAllAppointmentReport?.branch_id.id || '',
      patient_ids: filtersAllAppointmentReport.patient_ids ? [filtersAllAppointmentReport.patient_ids] : [],
      appointment_status: filtersAllAppointmentReport.appointment_status || '',
      created_by_id: filtersAllAppointmentReport?.created_by_id?.id || '',
      service_type: filtersAllAppointmentReport.service_type || '',
      start_point: 0,
      limit: 100000,
      start_date: sdate,
      end_date: edate,
    };

    dispatch(AllAppointmentsData(body))
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array

        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
            // Add speciality to the result array
            result.push([
              `APPT - ${row?.appointment_id}` || '-',
              `${row?.patient_mrn || ''} - ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `,
              row?.iqama_id_no,
              row?.doctor_name,
              row?.speciality_information?.speciality_name || '-',
              row?.appt_type_information?.name || '-',
              row?.service_type_information?.name || '-',
              handlePkgArr(row)?.name?.toString() || '-',
              handlePkgArr(row)?.codeArr?.toString() || '-',
              moment(row?.appointment_date).format('DD-MM-YYYY') || '-',
              fTimeString(row?.start_time) || '-',
              row?.duration || '-',
              row?.created_by || '-',
              row?.appt_status_information?.name || '-',
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            [
              'ID',
              'Patient Name',
              'Iqama / ID',
              'Practitioner',
              'Department',
              'Type',
              'Service Type',
              'Pkg Assignment Name',
              'Pkg Assignment Code',
              'Date',
              'Time',
              'Duration',
              'Created By',
              'Status',
            ],
            ...(flattenedArray || []),
          ],
          'AllAppointmentsReports'
        );
      });
  };

  const handleFilter = (args) => {
    dispatch(handleFiltersAllAppointmentReport(args));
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
          value={filtersAllAppointmentReport.branch_id}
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
          value={filtersAllAppointmentReport.created_by_id}
          onChange={(event, newValue) => {
            handleFilter({ check: 'created_by_id', value: newValue });
          }}
          renderInput={(params) => <TextField focused {...params} label={t('created_by')} placeholder={t('select')} />}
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
          value={filtersAllAppointmentReport.speciality_ids}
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
                      filtersAllAppointmentReport.speciality_ids.some(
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
          value={filtersAllAppointmentReport.sub_speciality_ids}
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
                      filtersAllAppointmentReport.sub_speciality_ids.some((item) => option.name === item.name)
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
          value={filtersAllAppointmentReport.staff_ids}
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
                      selected || filtersAllAppointmentReport.staff_ids.some((item) => option.name === item.name)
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
          value={filtersAllAppointmentReport.appointment_status}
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
          value={filtersAllAppointmentReport?.service_type}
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
        <CustomDatePicker
          label={t('start_date')}
          selected={filtersAllAppointmentReport.start_date}
          // maxDate={filtersAllAppointmentReport?.end_date}
          onChange={(date) => {
            handleFilter({ check: 'start_date', value: date });
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={filtersAllAppointmentReport?.end_date}
          // minDate={filtersAllAppointmentReport?.start_date}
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
            {t('all_appointments_report')}
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem onClick={() => downloadExcel()}>{t('export_as_excel')}</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <AllAppointmenReportTable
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

export default AllAppointmenReport;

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
