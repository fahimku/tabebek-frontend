import { Box, Checkbox, Typography } from '@mui/material';
import React from 'react';
import MuiDialog from 'src/components/form/MuiDialog';

const SettingModal = ({ open, close, tableColums, omittedColumns, handleCheckboxChange }) => {
  const disabledArr = ['Code', 'Desc.', 'Qty', 'Price', 'Disc.(%)'];
  return (
    <>
      <MuiDialog open={open} title="Manage Table Columns" close={close} size="xs">
        {tableColums?.slice(0, tableColums?.length - 1)?.map((item) => {
          return (
            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
              <Typography>{item?.name}</Typography>
              <Checkbox
                checked={!omittedColumns?.includes(item?.name)}
                disabled={disabledArr?.includes(item?.name)}
                onChange={(e) => {
                  handleCheckboxChange(item.name);
                }}
              />
            </Box>
          );
        })}
      </MuiDialog>
    </>
  );
};

export default SettingModal;
