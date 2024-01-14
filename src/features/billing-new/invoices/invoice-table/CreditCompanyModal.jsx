import React from 'react';
import { Grid, IconButton } from '@mui/material';
import { t } from 'i18next';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetPaidByCreditCompany, InvoicePayByCredit } from 'src/features/billing/config/BillingApi';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import DriveFileMoveIcon from '@mui/icons-material/DriveFileMove';
import { useState } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const CreditCompanyModal = ({ selectedId }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { control, watch } = useForm({
    defaultValues: {
      paid_credit_id: '',
    },
  });
  const { creditCompaniesList } = useSelector((state) => state.BillingSlice);

  const [show, setShow] = useState(false);

  const handleCreditPay = () => {
    if (watch('paid_credit_id')?.id) {
      dispatch(
        InvoicePayByCredit({
          invoice_id: selectedId,
          credit_company_id: watch('paid_credit_id')?.id,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            setShow(false);
            navigate('/billings/1');
          }
        });
    } else {
      toast.warn('please select company.');
    }
  };

  return (
    <>
      <IconButton onClick={() => setShow(true)}>
        <DriveFileMoveIcon />
      </IconButton>
      <MuiDialog close={() => setShow(false)} open={show} title={t('Transfer To Credit Company')} size="xs">
        <Grid container spacing={2} component="form" marginTop noValidate>
          <Grid item xs={12}>
            <MuiAutoComplete
              name="paid_credit_id"
              label="Credit Company"
              list={creditCompaniesList}
              onOpen={() => {
                if (creditCompaniesList?.length === 0) {
                  dispatch(GetPaidByCreditCompany());
                }
              }}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option?.name || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid
            item
            xs={12}
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
            }}
          >
            <MuiSubmitBtn text="Cancel" type="button" width="6rem" textSize="1rem" onClick={() => setShow(false)} />
            <MuiSubmitBtn
              text="submit"
              variant="contained"
              type="button"
              width="6rem"
              textSize="1rem"
              onClick={() => handleCreditPay()}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default CreditCompanyModal;
