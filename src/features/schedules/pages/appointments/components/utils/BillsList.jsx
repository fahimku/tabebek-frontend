import { Grid, IconButton, MenuItem, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React, { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiDatePicker from '../../../../../../components/form/MuiDatePicker';
import MuiPagination from '../../../../../../components/form/MuiPagination';
import MuiSubmitBtn from '../../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../../components/form/MuiTextField';
import MuiTable from '../../../../../../components/ui/MuiTable';
import NoData from '../../../../../../components/ui/NoData';
import { getDateFormate, getToday } from '../../../../../../constants/helper';
import { GetAptBills } from '../../config/AppointmentApi';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from '../../../../../../components/ui/DropDown';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import { PrintReceipt } from 'src/features/billing/config/BillingApi';
import moment from 'moment';
import PaymentPrint from 'src/features/billing-new/billing-prints/payment-prints/PaymentPrint';

const BillsList = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, watch } = useForm({
    defaultValues: {
      search: '',
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { appointmentData, aptBillsList } = useSelector((state) => state.AppointmentSlice);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [menu1, setMenu1] = useState(null);
  const [printAbleInvoice, setPrintAbleInvoice] = useState({});

  const body = {
    patient_id: appointmentData?.patient_id?.id,
    search: watch('search'),
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
    start_point: page1,
    limit: rowsPerPage1,
  };

  const handlePage1 = (newValue) => {
    setPage1(newValue);
    body.start_point = newValue;
    dispatch(GetAptBills(body));
  };

  const handleRowsPerPage1 = (newValue) => {
    setRowsPerPage1(newValue);
    body.limit = newValue;
    dispatch(GetAptBills(body));
  };

  const handleFilters = (data) => {
    const { search, start_date, end_date } = data;
    setPage1(0);
    setRowsPerPage1(10);
    const body = {
      patient_id: appointmentData?.patient_id?.id,
      search: search,
      start_date: getDateFormate(start_date),
      end_date: getDateFormate(end_date),
      start_point: 0,
      limit: 10,
    };
    if (appointmentData?.patient_id?.id) {
      dispatch(GetAptBills(body));
    }
  };

  const handleOpenPreview = useCallback((item) => {
    dispatch(PrintReceipt(item?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);
        }
      });
  }, []);

  return (
    <>
      <Grid
        container
        spacing={1}
        component="form"
        marginTop
        noValidate
        onSubmit={handleSubmit((data) => handleFilters(data))}
      >
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="search"
            label={t('Search')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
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
        <Grid item xs={12} md={3}>
          <MuiDatePicker
            name="end_date"
            label={t('end_date')}
            minDate={watch('start_date')}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSubmitBtn text="filter" />
        </Grid>
        <Grid item xs={12}>
          {aptBillsList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={invoiceTitles}>
                {aptBillsList?.data?.map((item, index) => (
                  <TableRow key={item?.id}>
                    <TableCell>{`REC - ${item?.receipt_number}`}</TableCell>
                    <TableCell>{moment(item?.create_date).format('DD-MM-YYYY')}</TableCell>
                    <TableCell>{item?.advance_amount}</TableCell>
                    <TableCell>{item?.unallocated_amount}</TableCell>
                    <TableCell>{item?.receipt_amount}</TableCell>
                    <TableCell align="center">
                      <InvoiceToolbar handleOpen={() => handleOpenPreview(item)}>
                        <PaymentPrint invoice={printAbleInvoice} printedName={userData?.name} />
                      </InvoiceToolbar>
                      {/* <IconButton onClick={(event) => setMenu1(event.currentTarget)}>
                        <MoreVertIcon />
                      </IconButton> */}
                    </TableCell>
                  </TableRow>
                ))}
              </MuiTable>
              <MuiPagination
                page={page1}
                rowsPerPage={rowsPerPage1}
                setPage={(newValue) => handlePage1(newValue)}
                setRowsPerPage={(newValue) => handleRowsPerPage1(newValue)}
                label={t('receipts per page')}
                count={aptBillsList?.total_rows}
              />
            </>
          ) : (
            <NoData value={t('receipts')} />
          )}
        </Grid>
      </Grid>
      <DropDown ddlist={[]} ddWidth="9rem" control={menu1} setcontrol={setMenu1}>
        <MenuItem>print</MenuItem>
        <MenuItem>view</MenuItem>
        <MenuItem>receipt payment</MenuItem>
      </DropDown>
    </>
  );
};

export default BillsList;

const invoiceTitles = ['No.', 'date', 'Advance Used', 'UnAllocated', 'Receipt amt', 'action'];
