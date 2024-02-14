import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import DeliveryNotePatient from './DeliveryNotePatient';
import DeliveryNoteCustomer from './DeliveryNoteCustomer';
import { useForm } from 'react-hook-form';
import { currentTime, getToday } from 'src/constants/helper';
import { useLocation, useParams } from 'react-router-dom';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useSelector } from 'react-redux';
import { handleDeliveryNoteStatus } from '../../config/DeliveryNoteSlice';
import DeliveryNoteAssignedItemTable from './DeliveryNoteAssignedItemTable';
import DeliveryNoteFooter from './DeliveryNoteFooter';
import DeliveryNoteActivityLogs from './DeliveryNoteActivityLogs';

const DeliveryNoteDetails = () => {
  const { state } = useLocation();
  const { id } = useParams();
  const viewOnly = state?.isView;
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { deliveryNoteStatus } = useSelector((state) => state.DeliveryNoteSlice);
  const { draft_invoice, approve_invoice } = roleHasPermissionList;
  const logedInBUObj = userData?.default_login_business_unit_id;
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: '',
      customer_id: '',
      invoice_time: currentTime(),
      invoice_date: getToday(),
      warehouses_id: '',
      patient_id: '',
      patient_gender: '',
      bill_type: '',
      patient_country: '',
      patient_IqamaID: '',
      staff_id: '',
      comment: '',
      cost_center_id: '',
      receipt_amount: 0,
      payment_mode_id: '',
      advance_amount: 0,
      payment_transaction_id: '',
    },
  });

  const handleAdded = (value) => {
    dispatch(handleDeliveryNoteStatus(value));
  };

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12} lg={6}>
          <DeliveryNotePatient control={control} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <DeliveryNoteCustomer control={control} watch={watch} viewOnly={viewOnly} />
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}>
          <DeliveryNoteAssignedItemTable tableData={[]} viewOnly={viewOnly} setValue={setValue} />
        </Grid>
        <Grid item xs={12} md={6} lg={8}></Grid>
        <Grid item xs={12} md={6} lg={4}>
          <DeliveryNoteFooter
            control={control}
            watch={watch}
            setValue={setValue}
            viewOnly={viewOnly}
            handleAdded={handleAdded}
          />
        </Grid>
        {!viewOnly && (
          <Grid item xs={12} align="right">
            {!deliveryNoteStatus && approve_invoice?.add && id ? (
              <MuiSubmitBtn
                variant="contained"
                width="9rem"
                text="Save as approve"
                // onClick={() => handleCreateCashInvoice('Approved')}
              />
            ) : (
              (deliveryNoteStatus || draft_invoice?.add) && (
                <MuiSubmitBtn
                  variant="contained"
                  width="9rem"
                  text="save as draft"
                  // onClick={() => handleCreateCashInvoice('Draft')}
                />
              )
            )}
          </Grid>
        )}
        <Grid item xs={12}>
          <DeliveryNoteActivityLogs control={control} viewOnly={viewOnly} />
        </Grid>
      </Grid>
    </>
  );
};

export default DeliveryNoteDetails;
