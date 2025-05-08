import { Grid } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { GetClinicNoteApptReport } from 'src/features/reports/config/ReportsApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { getDateFormate } from 'src/constants/helper';
import ClinicNoteApptSideModalTable from './ClinicNoteApptSideModalTable';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import MuiSideModal from 'src/components/ui/MuiSideModal';

const ClinicNoteApptSideModal = ({
  open,
  close,
  selectType,
  buId,
  subSpId,
  defaultStart,
  defaultEnd,
  selectStaffId,
}) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      patient_id: '',
      appointment_status: '',
      start_date: defaultStart,
      end_date: defaultEnd,
    },
  });
  const { clinicNoteApptSummaryList } = useSelector((state) => state.ReportsSlice);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    business_unit_id: buId || '',
    staff_id: selectStaffId,
    sub_specality_ids: subSpId,
    patient_id: '',
    start_date: getDateFormate(defaultStart),
    end_date: getDateFormate(defaultEnd),
    appointment_status: '',
    start_point: 0,
    limit: 10,
  };

  const fetchList = () => {
    setLoading(true);

    body.business_unit_id = buId || '';
    body.sub_specality_ids = subSpId;
    body.staff_id = selectStaffId || '';
    body.patient_id = watch('patient_id') || '';
    body.type = selectType || '';
    body.appointment_status = watch('appointment_status') || '';
    body.rowsPerPage = rowsPerPage;
    body.start_date = getDateFormate(watch('start_date')) || getDateFormate(defaultStart);
    body.end_date = getDateFormate(watch('end_date')) || getDateFormate(defaultEnd);

    dispatch(GetClinicNoteApptReport(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchList();
  }, [selectType]);

  const hanldeFilters = () => {
    fetchList();
  };

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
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
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="appointment_status"
          label={t('Appointment Status')}
          isOptionEqualToValue={(option, value) => option === value}
          list={list}
          getOptionLabel={(option) => option || ''}
          control={control}
          rules={{
            required: false,
          }}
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
        <MuiSubmitBtn marginLeft="0px" text={t('filter')} />
      </Grid>
    </Grid>
  );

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

  return (
    <>
      <MuiSideModal open={open} close={close} title="Clinic Note Appointments">
        <ClinicNoteApptSideModalTable
          tableData={clinicNoteApptSummaryList?.data}
          filters={filters}
          loading={loading}
          selectType={selectType}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
      </MuiSideModal>
    </>
  );
};

export default ClinicNoteApptSideModal;

const list = ['Scheduled', 'Attended', 'Absent', 'Reschedule'];
//  ['Scheduled', 'Confirmed', 'Arrived', 'Visited', 'Cancelled'];
