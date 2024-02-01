import { Box, Grid, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from '../../../../../components/form/MuiTextField';
import MuiTable from '../../../../../components/ui/MuiTable';
import NoData from '../../../../../components/ui/NoData';
import MuiDatePicker from '../../../../../components/form/MuiDatePicker';
import MuiPagination from '../../../../../components/form/MuiPagination';
import AddUpdateBulkAppointmentModal from './AddUpdateBulkAppointmentModal';
import { GetBulkAppoinment } from '../config/BulkAppointmentApi';
import BulkPrintAble from './BulkPrintAble';
import ViewBulkCompletedModal from './ViewBulkCompletedModal';
import { debounceFunc, getDateFormate } from '../../../../../constants/helper';
import AddBoxIcon from '@mui/icons-material/AddBox';
import MuiIcon from 'src/components/ui/MuiIcon';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import { useRef } from 'react';

const disableIcon = (
  <MuiIcon
    statusImage={
      <AddBoxIcon
        sx={{
          fill: (t) => `${t.palette.gray.light} !important`,
        }}
      />
    }
  />
);

const PendingBulkAppointments = ({
  // handleSubmit,
  control,
  setValue,
  watch,
  value,
  page1,
  setPage1,
  rowsPerPage1,
  setRowsPerPage1,
}) => {
  const dispatch = useDispatch();
  const invNoRef = useRef();
  const aprNoRef = useRef();
  const { bulkAppoinmentList } = useSelector((state) => state.BulkAppointmentSlice);
  // console.log(bulkAppoinmentList);

  const body = {
    status: value,
    obj: {
      start_point: page1,
      limit: rowsPerPage1,
      patient_id: watch('patient_id') || '',
      approval_number: watch('approval_number'),
      start_date: getDateFormate(watch('start_date')),
      end_date: getDateFormate(watch('end_date')),
      invoice_number: watch('invoice_number'),
    },
  };

  const handlePage1 = (newValue) => {
    setPage1(newValue);
    body.page1 = newValue;
    dispatch(GetBulkAppoinment(body));
  };

  const handleRowsPerPage1 = (newValue) => {
    setRowsPerPage1(newValue);
    body.rowsPerPage = newValue;
    dispatch(GetBulkAppoinment(body));
  };

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
    body.patient_id = newValue || '';
    dispatch(GetBulkAppoinment(body));
  };

  const handleInvoiceNo = debounceFunc((newValue) => {
    invNoRef.current = newValue;
    body.invoice_number = invNoRef.current;
    return dispatch(GetBulkAppoinment(body));
  }, 1000);

  const handleAprlNo = debounceFunc((newValue) => {
    aprNoRef.current = newValue;
    body.approval_number = aprNoRef.current;
    return dispatch(GetBulkAppoinment(body));
  }, 1000);

  const handleStartDate = (newValue) => {
    body.start_date = getDateFormate(newValue);
    dispatch(GetBulkAppoinment(body));
  };

  const handleEndDate = (newValue) => {
    body.end_date = getDateFormate(newValue);
    dispatch(GetBulkAppoinment(body));
  };

  return (
    <>
      <Grid container spacing={2} marginTop={0} component="form" noValidate>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <SearchInvoicePatient fetchData={handlePatientName} />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiTextField
            name="invoice_number"
            label={t('Invoice No')}
            required={false}
            changehandler={(newValue) => handleInvoiceNo(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiTextField
            name="approval_number"
            label={t('Approval No')}
            required={false}
            changehandler={(newValue) => handleAprlNo(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiDatePicker
            name="start_date"
            label={t('start_date')}
            inputFormat="dd-MM-yyyy"
            handleChange={(newValue) => handleStartDate(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiDatePicker
            name="end_date"
            label={t('End Date')}
            inputFormat="dd-MM-yyyy"
            handleChange={(newValue) => handleEndDate(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      </Grid>
      <Box mt={3}>
        {bulkAppoinmentList.total_rows !== 0 ? (
          <>
            {value === 0 ? (
              <MuiTable headlist={tableHead1}>
                {bulkAppoinmentList?.data?.map((item) => (
                  <TableRow key={item?.id}>
                    <TableCell>{item?.invoice_number || '-'}</TableCell>
                    <TableCell>{item?.approval_information?.approval_no || '-'}</TableCell>
                    <TableCell>{item?.invoice_date}</TableCell>
                    <TableCell>{`${item?.patient_information?.patient_mrn || ''}-${
                      item?.patient_information?.first_name || ''
                    } ${item?.patient_information?.family_name || ''}`}</TableCell>
                    <TableCell>{item?.service_code || '-'}</TableCell>
                    <TableCell>{item?.service_description_english || '-'}</TableCell>
                    <TableCell>{item?.no_of_session || '-'}</TableCell>
                    <TableCell>{item?.quantity || '-'}</TableCell>
                    <TableCell>{Number(item?.credit_note_qty || 0)}</TableCell>
                    <TableCell align="center">
                      {Number(item?.quantity) - Number(item?.credit_note_qty) !== 0 ? (
                        <AddUpdateBulkAppointmentModal selectedItem={item} value={value} />
                      ) : (
                        disableIcon
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </MuiTable>
            ) : (
              <MuiTable headlist={tableHead2}>
                {bulkAppoinmentList?.data?.map((item) => (
                  <TableRow key={item?.id}>
                    <TableCell>{item?.invoice_number || '-'}</TableCell>
                    <TableCell>{item?.approval_information?.approval_no || '-'}</TableCell>
                    <TableCell>{item?.invoice_date}</TableCell>
                    <TableCell>{`${item?.patient_information?.patient_mrn || ''}-${
                      item?.patient_information?.first_name || ''
                    } ${item?.patient_information?.family_name || ''}`}</TableCell>
                    <TableCell>{item?.service_code || '-'}</TableCell>
                    <TableCell>{item?.service_description_english || '-'}</TableCell>
                    <TableCell>{item?.no_of_session || '-'}</TableCell>
                    <TableCell>{item?.quantity || '-'}</TableCell>
                    <TableCell>{item?.credit_note_qty || '-'}</TableCell>
                    <TableCell>{item?.bulkCount?.total_count || '-'}</TableCell>
                    <TableCell>{item?.bulkCount?.consumed_count || '-'}</TableCell>
                    <TableCell>{item?.bulkCount?.remaining_qty || 0}</TableCell>
                    <TableCell align="center">
                      <ViewBulkCompletedModal selectedItem={item} />
                      <AddUpdateBulkAppointmentModal selectedItem={item} value={value} />
                      <BulkPrintAble bulkId={item?.id} />
                    </TableCell>
                  </TableRow>
                ))}
              </MuiTable>
            )}
            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={(newValue) => handlePage1(newValue)}
              setRowsPerPage={(newValue) => handleRowsPerPage1(newValue)}
              label={t('appointments per page')}
              count={bulkAppoinmentList.total_rows}
            />
          </>
        ) : (
          <NoData value={t('appointments')} />
        )}
      </Box>
    </>
  );
};

export default PendingBulkAppointments;

const tableHead1 = [
  'invoice no',
  'approval no',
  'date',
  'patient',
  'code',
  'description',
  'No. Of Sessions',
  'qty',
  'Credit note qty.',
  'action',
];

const tableHead2 = [
  'invoice no',
  'approval no',
  'date',
  'patient',
  'code',
  'description',
  'No. Of Sessions',
  'qty',
  'credit note qty.',
  'total count',
  'consumed count',
  'remaining qty',
  'action',
];
