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
  GetAppointmentSummary,
  GetBuSpSubSpAndStaff,
  GetReportBUApi,
} from '../../../config/ReportsApi';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiDatePicker from '../../../../../components/form/MuiDatePicker';
import { getToday, getDateFormate } from '../../../../../constants/helper';
import { useParams } from 'react-router-dom';
import { handleSpSubSpStaff } from '../../../config/ReportsSlice';
import MuiSelect from '../../../../../components/form/MuiSelect';
import DropDown from '../../../../../components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import AppointmentReportTable from './AppointmentReportTable';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';

const AppointmentReport = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: null,
      start_point: 0,
      limit: 10,
      type: '',
      status: '',
      service_type: '',
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const {
    reportBUList,
    reportSpecialityList,
    reportSubSpecialityList,
    reportDoctorList,
    selectedStaff,
    appointmentSummaryList,
  } = useSelector((state) => state.ReportsSlice);
  //   console.log(appointmentSummaryList);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
    speciality_id: watch('speciality_id')?.id || reportSpecialityList[0]?.id,
    sub_speciality_id: watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id,
    starff_ids: [],
    type: watch('type') || '',
    status: watch('status') || '',
    service_type: watch('service_type') || '',
    start_point: 0,
    limit: rowsPerPage,
    start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
    end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
  };

  const fetchList = () => {
    setLoading(true);
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });

    body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
    body.speciality_id = watch('speciality_id')?.id || reportSpecialityList[0]?.id || '';
    body.sub_speciality_id = watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id || '';
    body.starff_ids = arr;
    body.type = watch('type') || '';
    body.status = watch('status') || '';
    body.service_type = watch('service_type') || '';
    body.start_date = getDateFormate(watch('start_date')) || getDateFormate(getToday());
    body.end_date = getDateFormate(watch('end_date')) || getDateFormate(getToday());

    dispatch(GetAppointmentSummary(body))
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
    if (userData?.id) {
      setLoading(true);
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buData = data?.length > 0 ? data[0] : [];
          dispatch(GetBuSpSubSpAndStaff(buData?.id))
            .unwrap()
            .then(({ data: { data } }) => {
              dispatch(
                handleSpSubSpStaff({
                  check: 'sp',
                  newData: buData,
                })
              );
              const body = {
                business_unit_id: buData?.id,
                speciality_id: buData?.id,
                sub_speciality_id: buData?.sub_specialities?.length > 0 ? buData?.sub_specialities[0]?.id : '',
                starff_ids: [],
                type: watch('type'),
                status: watch('status'),
                start_point: 0,
                limit: 10,
                start_date: getDateFormate(getToday()),
                end_date: getDateFormate(getToday()),
              };

              dispatch(GetAppointmentSummary(body))
                .unwrap()
                .then(({ data }) => {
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
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });

    body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
    body.speciality_id = watch('speciality_id')?.id || reportSpecialityList[0]?.id || '';
    body.sub_speciality_id = watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id || '';
    body.starff_ids = arr;
    body.type = watch('type') || '';
    body.status = watch('status') || '';
    body.service_type = watch('service_type') || '';
    body.start_date = getDateFormate(watch('start_date')) || getDateFormate(getToday());
    body.end_date = getDateFormate(watch('end_date')) || getDateFormate(getToday());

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
    //       'Canceled Time',
    //       'Canceled Reason',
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
                    newData: data?.length > 0 ? data[0] : [],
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
      <Grid item xs={12} sm={6} md={3} xl={2}>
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
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiSelect
          name="type"
          label={t('Patient Type')}
          // defaultValue={visitTypeList[0]}
          // value={appointmentData.visit_type}
          // changeHandler={(newValue) => handleVisitType(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        >
          {typeList.map((item) => (
            <MenuItem value={item}>{item}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiSelect
          label={t('Service Type')}
          name="service_type"
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">Choose</MenuItem>
          {serviceTypeList.map((item) => (
            <MenuItem value={item}>{item}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiSelect
          name="status"
          label={t('Appointment Status')}
          // value={appointmentData.visit_type}
          // changeHandler={(newValue) => handleVisitType(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">Choose</MenuItem>
          {statusList.map((item) => (
            <MenuItem value={item}>{item}</MenuItem>
          ))}
        </MuiSelect>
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
            Appointment Summary
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem>Export as pdf</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>Export as excel</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <AppointmentReportTable
          tableData={appointmentSummaryList?.data}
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

export default AppointmentReport;

const typeList = ['Cash', 'Credit', 'Insurance'];

const statusList = ['Scheduled', 'Confirmed', 'Arrived', 'Visited', 'Cancelled', 'No Show', 'Walk In'];
const serviceTypeList = [
  'Consultation',
  'Free Consultation',
  'Treatment',
  'Free Treatment',
  'Functional',
  'Home care ',
  'Yoga',
  'Pilates',
  'Splint',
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
