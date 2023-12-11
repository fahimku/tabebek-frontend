import React from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const WantToGoApprovalModal = ({ open, close, reset }) => {
  return (
    <>
      <MuiDialog
        close={() => {
          close();
          reset();
        }}
        open={open}
        title={t('This appointment required approval!')}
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
              text="Cancel"
              type="button"
              width="6rem"
              textSize="1rem"
              onClick={() => {
                reset();
              }}
            />
            <MuiSubmitBtn
              text="Go to approval"
              variant="contained"
              width="9rem"
              textSize="1rem"
              type="link"
              onClick={(e) => {
                e.preventDefault();
                window.open(`/approvals`, '_blank');
                reset();
              }}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default WantToGoApprovalModal;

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
