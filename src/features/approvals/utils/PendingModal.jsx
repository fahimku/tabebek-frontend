import { Grid, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiCheckBox from '../../../components/form/MuiCheckBox';
import MuiDialog from '../../../components/form/MuiDialog';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../components/form/MuiTextField';
import MuiTable from '../../../components/ui/MuiTable';
import { PendingAprStatus } from '../config/ApprovalApi';
import { handleApprovalList, handlePendingApprovals } from '../config/ApprovalSlice';
import { toast } from 'react-toastify';

const PendingModal = ({ open, close, id }) => {
  const dispatch = useDispatch();
  const { singlePendingApr } = useSelector((state) => state.ApprovalSlice);
  const { appointment_date, doctor_name, insurance_company, patient_name, serviceList, medicineList } =
    singlePendingApr;

  const handleSubmitPending = () => {
    var arr = [];
    serviceList?.map((item) => {
      if (item?.checkbox_status) {
        arr.push(item?.id);
      }
    });
    if (arr?.length !== 0) {
      dispatch(
        PendingAprStatus({
          serviceList: arr,
          medicineList: [],
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (serviceList?.length === arr?.length) {
              dispatch(
                handleApprovalList({
                  check: 'pending',
                  id,
                })
              );
            }
            close();
          }
        });
    } else {
      toast.warn('please add atleast one service.');
    }
  };

  return (
    <MuiDialog open={open} close={close} title={t('Pending Preview')} size="md">
      <Grid container spacing={1} marginTop={0}>
        <Grid item xs={12} md={4}>
          <MuiTextField disabled={true} label={t('patient name')} inputValue={patient_name} />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField disabled={true} label={t('company/Policy no.')} inputValue={insurance_company} />
        </Grid>
        <Grid item xs={12} md={2}>
          <MuiTextField disabled={true} label={t('invoice date')} inputValue={appointment_date} />
        </Grid>
        <Grid item xs={12} md={2}>
          <MuiTextField disabled={true} label={t('doctor')} inputValue={doctor_name} />
        </Grid>
        {serviceList?.length !== 0 && (
          <>
            <Grid
              item
              xs={12}
              sx={{
                textDecoration: 'underline',
              }}
            >
              Services:
            </Grid>
            <Grid item xs={12}>
              <MuiTable headlist={titles}>
                {serviceList?.map((item, index) => {
                  return (
                    <TableRow key={item?.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell align="center">
                        <MuiCheckBox
                          value={item?.checkbox_status}
                          changehandler={(newValue) => {
                            dispatch(
                              handlePendingApprovals({
                                selectedIndex: index,
                                value: newValue,
                              })
                            );
                          }}
                        />
                      </TableCell>
                      <TableCell>{item?.service_code}</TableCell>
                      <TableCell>{item?.service_description_english}</TableCell>
                      <TableCell>{item?.quantity}</TableCell>
                      <TableCell>{item?.unit_price}</TableCell>
                      <TableCell>{item?.gross_amount}</TableCell>
                      <TableCell>{item?.discount_amount}</TableCell>
                      <TableCell>{item?.vat_amount}</TableCell>
                      <TableCell>{item?.net_amount}</TableCell>
                    </TableRow>
                  );
                })}
              </MuiTable>
            </Grid>
          </>
        )}
        {medicineList?.length !== 0 && (
          <>
            <Grid
              item
              xs={12}
              sx={{
                textDecoration: 'underline',
              }}
            >
              Medicines:
            </Grid>
            <Grid item xs={12}>
              <MuiTable headlist={titles}>
                {medicineList?.map((item, index) => {
                  return (
                    <TableRow key={item?.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell align="center">
                        <MuiCheckBox
                          value={item?.checkbox_status}
                          changehandler={(newValue) => {
                            dispatch(
                              handlePendingApprovals({
                                selectedIndex: index,
                                value: newValue,
                              })
                            );
                          }}
                        />
                      </TableCell>
                      <TableCell>{item?.service_code}</TableCell>
                      <TableCell>{item?.service_description_english}</TableCell>
                      <TableCell>{item?.quantity}</TableCell>
                      <TableCell>{item?.unit_price}</TableCell>
                      <TableCell>{item?.gross_amount}</TableCell>
                      <TableCell>{item?.discount_amount}</TableCell>
                      <TableCell>{item?.vat_amount}</TableCell>
                      <TableCell>{item?.net_amount}</TableCell>
                    </TableRow>
                  );
                })}
              </MuiTable>
            </Grid>
          </>
        )}
        <Grid item xs={12} align="right">
          <MuiSubmitBtn type="button" text="save" onClick={() => handleSubmitPending()} />
        </Grid>
      </Grid>
    </MuiDialog>
  );
};

export default PendingModal;
const titles = [
  'no',
  'Action',
  'Code',
  'description',
  'qty',
  'unit price',
  'gross',
  'disc. amt.',
  'vat amount',
  'net amount',
];
