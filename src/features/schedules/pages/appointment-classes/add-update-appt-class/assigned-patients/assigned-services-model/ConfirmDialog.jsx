import React from 'react';
import { Box, Typography } from '@mui/material';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const ConfirmDialog = ({ open, onOkay, onCancel, title, size, data }) => {
  return (
    <MuiDialog open={open} title={'Following services are already assigned to patients:'} size={size || 'xs'}>
      <Box minHeight={'200px'} display={'flex'} justifyContent={'space-between'} flexDirection={'column'}>
        <Box>
          {data?.length > 0 &&
            data?.map((service) => {
              return (
                <Box my={0.5}>
                  <Typography ml={2}>
                    {' '}
                    <span style={{ color: 'red' }}>{service?.code} : </span>{' '}
                    {service[1 ? 'english_description' : 'arabic_description']}
                  </Typography>
                </Box>
              );
            })}
        </Box>
        <Box sx={{ mt: 'auto', mb: 2 }}>
          <Typography> Press 'okay' for set this all as global. </Typography>
        </Box>
        <Box textAlign={'right'}>
          <MuiSubmitBtn variant="outlined" text="cancel" height="30px" width="" onClick={() => onCancel()} />
          <MuiSubmitBtn variant="contained" text="okay" height="30px" width="" onClick={() => onOkay()} />
        </Box>
      </Box>
    </MuiDialog>
  );
};

export default ConfirmDialog;
