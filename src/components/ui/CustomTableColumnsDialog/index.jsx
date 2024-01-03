import { Box, Typography, Checkbox } from '@mui/material';
import MuiDialog from 'src/components/form/MuiDialog';
import { useState } from 'react';

export default function CustomTableColumnsDialog({
  columns,
  open,
  setOpen,
  title,
  localStorageTblName,
  handleClose,
  handleColumn,
}) {
  const forceUpdate = useForceUpdate();

  const isShowColumn = (val) => {
    const obj = JSON.parse(localStorage.getItem(localStorageTblName));
    return obj[val];
  };

  const hideShowTableColumns = (val) => {
    const obj = JSON.parse(localStorage.getItem(localStorageTblName));
    obj[val] = !obj[val];
    localStorage.setItem(localStorageTblName, JSON.stringify(obj));
    forceUpdate();
    if (handleColumn) {
      handleColumn();
    }
  };

  return (
    <MuiDialog
      open={open}
      title={title || 'Manage Table Columns'}
      close={() => {
        setOpen(!open);

        if (handleClose) {
          handleClose();
        }
      }}
      size="xs"
    >
      {columns &&
        columns.length > 0 &&
        columns.map(({ title, value, disabled }, i) => (
          <Box key={i} sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
            <Typography sx={{ my: 'auto' }}> {title || `column ${i + 1}`}</Typography>
            <Checkbox
              checked={isShowColumn(value)}
              size="small"
              disabled={disabled}
              onChange={() => {
                hideShowTableColumns(value);
              }}
            />
          </Box>
        ))}
    </MuiDialog>
  );
}

// Hook to force component to re-render
export function useForceUpdate() {
  const [, setTick] = useState(0);
  const update = () => setTick((tick) => tick + 1);
  return update;
}
