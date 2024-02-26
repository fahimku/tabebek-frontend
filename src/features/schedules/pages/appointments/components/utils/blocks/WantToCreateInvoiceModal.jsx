import React from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import {
  handleCIAdvance,
  handleCashInvoiceStatus,
} from 'src/features/billing-new/invoices/cash-invoice/config/CashInvoiceSlice';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { useSelector } from 'react-redux';

const WantToCreateInvoiceModal = ({ open, close, newApt, reset }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.AuthSlice);

  // console.log(newApt);
  const createInvLink = () => {
    // dispatch(handleCIAdvance());
    // dispatch(handleCashInvoiceStatus(false));
    // navigate(`/invoice/${newApt?.bill_type?.toLowerCase()}-invoice`, {
    //   state: {
    //     appointment_id: newApt?.id,
    //     business_unit_id: userData?.default_login_business_unit_id,
    //     bill_type: newApt?.bill_type,
    //     practitioner_id: newApt?.staff_id,
    //     patient_id: newApt?.patient_id,
    //     gender: newApt?.patient_information?.gender,
    //     aptType: 'Appointment',
    //     section_type: 'CalendarScreen',
    //   },
    // });
    // reset();

    navigate(`/add-delivery-note`, {
      state: {
        serviceOrderId: newApt?.service_order_id,
        apptId: newApt?.id,
        type: 'ApptList',
      },
    });

    // appointment-delivery-note/apptid/serviceorderid
  };
  return (
    <>
      <MuiDialog
        close={() => {
          close();
          reset();
        }}
        open={open}
        title={t('Do You Want to Delivery Note?')}
        size="xs"
      >
        <Grid container spacing={2} component="form" marginTop noValidate>
          <Grid
            item
            xs={12}
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
            }}
          >
            <MuiSubmitBtn
              type="button"
              text="No"
              width="6rem"
              textSize="1rem"
              onClick={() => {
                reset();
              }}
            />
            <MuiSubmitBtn
              text="Yes"
              variant="contained"
              width="6rem"
              textSize="1rem"
              type="link"
              onClick={(e) => createInvLink()}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default WantToCreateInvoiceModal;

// {
//   e.preventDefault();
//   window.open(`/invoice/create-${newApt?.bill_type?.toLowerCase()}-invoice#${newApt?.id}`, '_blank');
//   reset();
// }

{
  /* <Typography>
Want to Create Invoice
<a
  href={`/invoice/update-${newApt?.bill_type?.toLowerCase()}-invoice/${newApt?.appointment_id}/`}
  target="_blank"
  rel="noopener noreferrer"
  style={{
    marginLeft: '5px',
    textDecoration: 'underline',
  }}
>
  create
</a>
</Typography> */
}

{
  /* <Link
              href={`/invoice/create-${newApt?.bill_type?.toLowerCase()}-invoice#${newApt?.id}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#fff',
                backgroundColor: '#0e90a9',
                fontSize: '13px',
                boxShadow: 'none!important',
                width: '6rem',
                height: '2.5rem',
                marginLeft: '0.5rem',
                textTransform: 'capitalize',
                fontSize: '1rem',
                borderRadius: '5px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                ':hover': {
                  backgroundColor: '#0FA899',
                },
              }}
            >
              Yes
            </Link> */
}
