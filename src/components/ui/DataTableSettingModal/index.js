import { Box, Checkbox, Typography } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import MuiDialog from 'src/components/form/MuiDialog';

const DataTableSettingModal = ({ open, close, tableColums, omittedColumns, preDisabled, handleCheckboxChange }) => {
  return (
    <>
      <MuiDialog open={open} title={t('manage_table_cols')} close={close} size="xs">
        {tableColums?.slice(0, tableColums?.length - 1)?.map((item) => {
          return (
            <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
              <Typography>{item?.name}</Typography>
              <Checkbox
                checked={!omittedColumns?.includes(item?.name)}
                disabled={preDisabled?.includes(item?.name)}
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

export default DataTableSettingModal;
