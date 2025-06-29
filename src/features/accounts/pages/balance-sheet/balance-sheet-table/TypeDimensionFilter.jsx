import React, { useState } from 'react';
import {
  Button,
  Popover,
  Typography,
  Select,
  MenuItem,
  Divider,
  Autocomplete,
  TextField,
  Chip,
  FormControlLabel,
  Checkbox,
  Box,
  IconButton,
} from '@mui/material';
import { useSelector } from 'react-redux';
import { handleBalanceSheetFilters } from '../config/BalanceSheetSlice';
import { getReportDimentions } from '../config/BalanceSheetApi';
import { useDispatch } from 'react-redux';
import RefreshIcon from '@mui/icons-material/Refresh';

export default function TypeDimensionFilter() {
  const dispatch = useDispatch();
  const { balanceSheetFilters, reportDimentionsList } = useSelector((state) => state.BalanceSheetSlice);

  const [anchorEl, setAnchorEl] = useState(null);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleTypeChange = (event) => {
    const newType = event.target.value;

    dispatch(
      handleBalanceSheetFilters({
        check: 'changeValue',
        name: 'dimensions',
        value: [],
      })
    );
    dispatch(
      handleBalanceSheetFilters({
        check: 'changeValue',
        name: 'type',
        value: newType,
      })
    );
    if (newType) {
      dispatch(
        getReportDimentions({
          type: newType,
        })
      );
    }
  };

  const handleDimensionsChange = (event, newValue) => {
    dispatch(
      handleBalanceSheetFilters({
        check: 'changeValue',
        name: 'dimensions',
        value: newValue,
      })
    );
  };

  const handleRefresh = () => {
    dispatch(
      handleBalanceSheetFilters({
        check: 'changeValue',
        name: 'type',
        value: '',
      })
    );
    dispatch(
      handleBalanceSheetFilters({
        check: 'changeValue',
        name: 'dimensions',
        value: [],
      })
    );
  };

  const open = Boolean(anchorEl);

  // ? `${balanceSheetFilters?.type}${balanceSheetFilters?.dimensions.length ? ': ' + `${balanceSheetFilters?.dimensions[0]?.name || ''}...` : ''}`
  return (
    <>
      <Button
        variant="outlined"
        onClick={handleOpen}
        sx={{
          textTransform: 'none',
          // width: '100%',
          height: '2.5rem',
        }}
      >
        {balanceSheetFilters?.dimensions?.length > 0
          ? `${balanceSheetFilters?.dimensions[0]?.name || ''}...`
          : 'Select Type & Dimensions'}
      </Button>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        PaperProps={{ sx: { minWidth: 250, p: 2 } }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography variant="subtitle2" gutterBottom>
            Type
          </Typography>
          {/* <IconButton onClick={() => handleRefresh()}>
            <RefreshIcon fontSize="20px" />
          </IconButton> */}
        </Box>
        <Select fullWidth size="small" value={balanceSheetFilters?.type} onChange={handleTypeChange}>
          <MenuItem disabled value="">
            Select Type
          </MenuItem>
          {typeList?.map((type) => (
            <MenuItem key={type} value={type}>
              {type}
            </MenuItem>
          ))}
        </Select>
        <Divider sx={{ my: 2 }} />
        <Typography variant="subtitle2" gutterBottom>
          Dimensions
        </Typography>
        <Autocomplete
          multiple
          size="small"
          disabled={!balanceSheetFilters?.type}
          disableCloseOnSelect
          options={reportDimentionsList || []}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={balanceSheetFilters?.dimensions}
          onChange={handleDimensionsChange}
          renderTags={(tagValue, getTagProps) =>
            tagValue?.slice(0, 1)?.map((option, index) => {
              return (
                <>
                  <Chip {...getTagProps({ index })} label={option?.name} />
                  {tagValue?.length > 1 ? `+${tagValue?.length - 1}..` : null}
                </>
              );
            })
          }
          renderOption={(props, option, { selected }) => {
            return (
              <li {...props}>
                <FormControlLabel label={option?.name} control={<Checkbox size="sm" checked={selected} />} />
              </li>
            );
          }}
          renderInput={(params) => <TextField {...params} variant="outlined" placeholder="Dimensions" />}
        />
      </Popover>
    </>
  );
}

const typeList = ['Employee', 'Department', 'Location', 'Project'];
