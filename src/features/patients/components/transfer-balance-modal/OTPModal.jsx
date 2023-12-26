import { Grid, Typography } from '@mui/material';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { PatientOtpBalanceTransfer, PatientVerifyOtpBalanceTransfer } from '../../config/PatientApi';
import { useParams } from 'react-router-dom';
import { LoadingButton } from '@mui/lab';

const OTPModal = ({ open, close, sPatientID, sAmount, closeParent, fetchList }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { singlePatientView } = useSelector((state) => state.PatientSlice);
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      otpInput: '',
    },
  });

  const [vLoading, setVLoading] = useState(false);
  const [rLoading, setRLoading] = useState(false);

  // console.log(singlePatientView);

  const handleVerify = (data) => {
    console.log(data);
    setVLoading(true);
    const body = {
      from_patient_id: id,
      to_patient_id: sPatientID,
      amount: sAmount,
      otp: data?.otpInput,
    };
    dispatch(PatientVerifyOtpBalanceTransfer(body))
      .unwrap()
      .then((data) => {
        setVLoading(false);
        if (data?.data?.success) {
          fetchList();
          closeParent();
          close();
        }
      });
  };

  const handleResentOTP = () => {
    setVLoading(true);
    const body = {
      from_patient_id: id,
      to_patient_id: sPatientID,
      amount: sAmount,
    };
    dispatch(PatientOtpBalanceTransfer(body))
      .unwrap()
      .then((data) => {
        setVLoading(false);
        if (data?.data?.success) {
          // setShowOtp(true);
        }
      });
  };
  return (
    <>
      <MuiDialog open={open} close={close} title="" size="xs">
        <Grid
          container
          spacing={2}
          component="form"
          marginTop
          noValidate
          onSubmit={handleSubmit((data) => handleVerify(data))}
        >
          <Grid item xs={12}>
            <Typography component="h1" fontSize="1.5rem" fontWeight="bold" textAlign="center">
              Verify
            </Typography>
            <Typography component="p" textAlign="center">
              {`Enter the verification code that we have sent via the phone number *******${singlePatientView?.phone?.slice(
                singlePatientView?.phone?.length - 4,
                singlePatientView?.phone?.length
              )}`}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="otpInput"
              label=""
              type="number"
              placeholder="Enter OTP"
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <LoadingButton
              loading={vLoading}
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                textTransform: 'capitalize',
              }}
            >
              Verify
            </LoadingButton>
          </Grid>
          <Grid item xs={12}>
            <LoadingButton
              loading={rLoading}
              type="button"
              fullWidth
              variant="outlined"
              sx={{
                textTransform: 'capitalize',
              }}
              onClick={() => handleResentOTP()}
            >
              Resend
            </LoadingButton>
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default OTPModal;
