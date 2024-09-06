import React from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const MoveToServiceOrderModal = ({ open, close, newApt, reset }) => {
  return (
    <>
      <MuiDialog
        close={() => {
          close();
          reset();
        }}
        open={open}
        title={t('do_you_want_to_create_service_order')}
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
              text={t('No')}
              width="6rem"
              textSize="1rem"
              onClick={() => {
                reset();
              }}
            />
            <MuiSubmitBtn
              text={t('yes')}
              variant="contained"
              width="6rem"
              textSize="1rem"
              type="link"
              onClick={(e) => {
                e.preventDefault();
                window.open(`/billing/update-service-order/${newApt?.service_order_id}`, '_blank');
                // window.open(`/invoice/create-${newApt?.bill_type?.toLowerCase()}-invoice#${newApt?.id}`, '_blank');
                reset();
              }}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default MoveToServiceOrderModal;
