import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';

const SingleLineInput = ({ type, rows, multiline, control, watch, setValue }) => {
  return (
    <>
      {type === 'textarea' ? (
        <MuiTextField name={type} type={type} multiline={multiline} rows={rows} disabled={true} />
      ) : (
        <MuiTextField name={type} type={type} disabled={true} />
      )}
    </>
  );
};

export default SingleLineInput;
