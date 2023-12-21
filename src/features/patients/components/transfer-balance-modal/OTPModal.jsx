import React, { useState } from 'react';
import MuiDialog from 'src/components/form/MuiDialog';

const OTPModal = ({ open, close }) => {
  const [otp, setOtp] = useState('');
  return (
    <>
      <MuiDialog open={open} size="sm">
        <OtpInput
          value={otp}
          onChange={setOtp}
          numInputs={4}
          renderSeparator={<span>-</span>}
          renderInput={(props) => <input {...props} />}
        />
      </MuiDialog>
    </>
  );
};

export default OTPModal;
