import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';

const CfSingleLineInput = ({ type, rows, multiline }) => {
  return <MuiTextField name={type} type={type} multiline={multiline} rows={rows} disabled={true} />;
};

export default CfSingleLineInput;
