import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import FindPatientInput from './FindPatientInput';
import OTPModal from './OTPModal';
import { useDispatch } from 'react-redux';
import { PatientOtpBalanceTransfer } from '../../config/PatientApi';
import { useParams } from 'react-router-dom';
import { LoadingButton } from '@mui/lab';

const TransferBalanceModal = ({ open, close, fetchList }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch, setError, clearErrors } = useForm({
    defaultValues: {
      amount: '',
      to_patient_id: '',
    },
  });
  const { singlePatientView, patientTransferAmt } = useSelector((state) => state.PatientSlice);

  const [patient, setPatient] = useState(null);
  const [showOtp, setShowOtp] = useState(false);
  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   var isPresent = selectedPatientBalance?.balance?.indexOf('(') > -1;
  //   if (isPresent)
  //     setAdvanceBalance(selectedPatientBalance?.balance?.slice(1, selectedPatientBalance?.balance?.length - 1));
  //   else setAdvanceBalance(0);
  // }, [selectedPatientBalance]);

  const handleAmount = (newValue) => {
    if (Number(newValue) <= patientTransferAmt) {
      setValue('amount', newValue);
      clearErrors('amount');
    }
  };

  const handleSendOtp = (data) => {
    if (data?.amount > 0) {
      setLoading(true);
      const body = {
        from_patient_id: id,
        to_patient_id: data?.to_patient_id?.id,
        amount: data?.amount,
      };
      dispatch(PatientOtpBalanceTransfer(body))
        .unwrap()
        .then(({ data }) => {
          setLoading(false);
          if (data?.success) {
            setShowOtp(true);
          }
        });
    } else {
      setError('amount', true);
    }
  };

  const handelCancel = () => {
    close();
  };

  return (
    <>
      <MuiDialog open={open} close={close} title={t('Transfer')} size="sm">
        <Grid
          container
          spacing={2}
          component="form"
          marginTop
          noValidate
          onSubmit={handleSubmit((data) => handleSendOtp(data))}
        >
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="from_patient_id"
              label={t('From')}
              disabled={true}
              inputValue={`${singlePatientView?.patient_mrn || ''} - ${singlePatientView?.first_name || ''} ${
                singlePatientView?.family_name || ''
              }`}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <FindPatientInput name="to_patient_id" label="To" setPatient={setPatient} control={control} />
          </Grid>
          <Grid
            item
            xs={12}
            sx={{
              '.MuiOutlinedInput-root': {
                paddingRight: '0px !important',
                '.MuiInputAdornment-positionEnd': {
                  width: '120%',
                  '.balanceBox': {
                    width: '100%',
                    backgroundColor: (t) => t.palette.gray.light,
                    padding: '8px',
                    borderRadius: '0 5px 5px 0',
                    borderLeft: '1px solid #aca7a7',
                  },
                },
              },
            }}
          >
            <MuiTextField
              name="amount"
              label={t('Amount')}
              type="number"
              isRequired={true}
              inputValue={watch('amount')}
              changehandler={(newValue) => handleAmount(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            >
              <Box className="balanceBox">{`Out of SAR.${patientTransferAmt}`}</Box>
            </MuiTextField>
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn
              type="button"
              width="6rem"
              height="2.2rem"
              variant="outlined"
              text="Cancel"
              onClick={() => handelCancel()}
            />
            <LoadingButton
              loading={loading}
              type="submit"
              variant="contained"
              sx={{
                marginLeft: '.5rem',
                textTransform: 'capitalize',
                width: '6rem',
              }}
            >
              Send OTP
            </LoadingButton>
          </Grid>
        </Grid>
      </MuiDialog>

      {showOtp && (
        <OTPModal
          open={showOtp}
          close={() => setShowOtp(false)}
          closeParent={close}
          sPatientID={watch('to_patient_id')?.id}
          sAmount={watch('amount')}
          fetchList={fetchList}
        />
      )}
    </>
  );
};

export default TransferBalanceModal;
