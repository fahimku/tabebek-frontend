import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, MenuItem, TextField } from '@mui/material';
import React, { useEffect, useState } from 'react';
import GoBack from 'src/components/ui/GoBack';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  ExportScheduledBookedSummary,
  GetBuSpSubSpAndStaff,
  GetReportBUApi,
  GetScheduledBookedSummary,
} from 'src/features/reports/config/ReportsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getToday, getDateFormate } from 'src/constants/helper';
import DropDown from 'src/components/ui/DropDown';
import ScheduledBookedRptTable from './ScheduledBookedRptTable';
import { handleSpSubSpStaff } from 'src/features/reports/config/ReportsSlice';
import { reportTableWrapper } from '../../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { useRef } from 'react';
import ScheduledBookedRptTableFooter from './ScheduledBookedRptTableFooter';

const ScheduledBookedReport = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: null,
      speciality_id: '',
      sub_speciality_id: '',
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
    scheduledBookedSummaryList,
  } = useSelector((state) => state.ReportsSlice);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
    speciality_id: watch('speciality_id')?.id || reportSpecialityList[0]?.id,
    sub_speciality_id: watch('sub_speciality_id')?.id || reportSubSpecialityList[0]?.id,
    starff_ids: [],
    start_date: getDateFormate(getToday()),
    end_date: getDateFormate(getToday()),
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
    body.rowsPerPage = rowsPerPage;
    body.start_date = getDateFormate(watch('start_date')) || getDateFormate(getToday());
    body.end_date = getDateFormate(watch('end_date')) || getDateFormate(getToday());

    dispatch(GetScheduledBookedSummary(body))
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
          var buId = data[0]?.id;
          setValue('business_unit_id', data[0]);
          dispatch(GetBuSpSubSpAndStaff(buId))
            .unwrap()
            .then(({ data: { data } }) => {
              setValue('speciality_id', data[0]);
              setValue('sub_speciality_id', data[0]?.sub_specialities[0]);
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
                start_date: getDateFormate(getToday()),
                end_date: getDateFormate(getToday()),
              };

              dispatch(GetScheduledBookedSummary(body))
                .unwrap()
                .then(({ data }) => {
                  setTotalRows(data?.total_rows);
                  setLoading(false);
                });
            });
        });
    } else {
      dispatch(
        handleSpSubSpStaff({
          check: 'sp',
          newData: reportSpecialityList[0],
        })
      );
    }
  }, []);

  const hanldeFilters = () => {
    fetchList();
  };

  const handlePageChange = (page) => {
    body.start_point = page - 1;
    if (page - 1 !== 0) fetchList();
  };

  const handlePerRowsChange = (newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    // fetchList();
    setRowsPerPage(newPerPage);
  };

  const downloadExcel = () => {
    var arr = [];
    selectedStaff?.map((item) => {
      arr.push(item?.id);
    });

    const body = {
      business_unit_id: watch('business_unit_id')?.id || reportBUList[0]?.id,
      speciality_id: watch('speciality_id') || reportSpecialityList[0]?.id,
      sub_speciality_id: watch('sub_speciality_id') || reportSubSpecialityList[0]?.id,
      starff_ids: arr,
      start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
      end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
    };

    dispatch(ExportScheduledBookedSummary(body));
  };

  const filters = (
    <Grid
      container
      spacing={2}
      component="form"
      marginTop
      noValidate
      onSubmit={handleSubmit((data) => hanldeFilters(data))}
    >
      <Grid item xs={12} md={3}>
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
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="speciality_id"
          label={t('speciality')}
          disableClearable={true}
          list={reportSpecialityList}
          getOptionLabel={(option) => option?.speciality_name || reportSpecialityList[0]?.speciality_name}
          changehandler={(newValue) => {
            setValue('sub_speciality_id', '');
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
            <TextField focused {...params} label="Practitioner" placeholder="Select multiple.." />
          )}
        />
      </Grid>
      <Grid item xs={6} md={3}>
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
      <Grid item xs={6} md={3}>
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
      <Grid item xs={12} md={3}>
        <MuiSubmitBtn text={t('filter')} />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Clinic Accupancy Summary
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
        <ScheduledBookedRptTable tableData={scheduledBookedSummaryList?.data} filters={filters} loading={loading} />
        <ScheduledBookedRptTableFooter calcInfo={scheduledBookedSummaryList?.calculation_Info} />
      </Box>
    </>
  );
};

export default ScheduledBookedReport;

const Titles = [
  'Specialist / Doctor Name',
  'Scheduled hours',
  'Booked Hours',
  'Booked(%)',
  'Total Bookings',
  'White Hours',
  'White Hours(%)',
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

//   <Grid item xs={12}>
//   {scheduledBookedSummaryList?.length !== 0 ? (
//     <>
//       <MuiTable headlist={Titles}>
//         {scheduledBookedSummaryList?.data?.map((item) => (
//           <TableRow key={item?.id}>
//             <TableCell>{item?.doctor_name}</TableCell>
//             <TableCell>{item?.scheduledHour}</TableCell>
//             <TableCell>{item?.bookedHour}</TableCell>
//             <TableCell>{getFixedAmount(item?.bookedPresentage)}</TableCell>
//             <TableCell>{item?.bookingCount}</TableCell>
//             <TableCell>{item?.whiteHour}</TableCell>
//             <TableCell>{item?.whitePresentage}</TableCell>
//           </TableRow>
//         ))}
//       </MuiTable>
//     </>
//   ) : (
//     <NoData value={t('summary')} />
//   )}
// </Grid>
// <Grid item xs={12} md={3}>
//   <InvoiceBox>
//     <Typography>Total Scheduled (hours):</Typography>
//     <Typography>{scheduledBookedSummaryList?.calculation_Info?.totalScheduledHour}</Typography>
//   </InvoiceBox>
//   <InvoiceBox>
//     <Typography>Total booked (hours):</Typography>
//     <Typography>{scheduledBookedSummaryList?.calculation_Info?.totalBookedHour}</Typography>
//   </InvoiceBox>
//   <InvoiceBox>
//     <Typography>Total booked (%):</Typography>
//     <Typography>{scheduledBookedSummaryList?.calculation_Info?.totalBookedPresentage}</Typography>
//   </InvoiceBox>
//   <InvoiceBox>
//     <Typography>Total Bookings:</Typography>
//     <Typography>{scheduledBookedSummaryList?.calculation_Info?.totalBookingCount}</Typography>
//   </InvoiceBox>
//   <InvoiceBox>
//     <Typography>Total Break (hours):</Typography>
//     <Typography>{scheduledBookedSummaryList?.calculation_Info?.totalBreakHour}</Typography>
//   </InvoiceBox>
//   <InvoiceBox>
//     <Typography>Total White (hours):</Typography>
//     <Typography>{scheduledBookedSummaryList?.calculation_Info?.totalWhiteHour}</Typography>
//   </InvoiceBox>
//   <InvoiceBox>
//     <Typography>Total White(%):</Typography>
//     <Typography>{scheduledBookedSummaryList?.calculation_Info?.totalWhitePresentage}</Typography>
//   </InvoiceBox>
//   <InvoiceBox>
//     <Typography>Total Working (hours)</Typography>
//     <Typography>{scheduledBookedSummaryList?.calculation_Info?.totalWorkingHour}</Typography>
//   </InvoiceBox>
// </Grid>
