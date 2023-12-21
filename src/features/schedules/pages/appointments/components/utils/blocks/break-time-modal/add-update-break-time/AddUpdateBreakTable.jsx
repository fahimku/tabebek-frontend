import { Autocomplete, IconButton, TextField } from '@mui/material';
import React, { useCallback } from 'react';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { handleApptBreakTime } from 'src/features/schedules/pages/appointments/config/AppointmentSlice';

const BreakTimeAction = ({ index }) => {
  const dispatch = useDispatch();
  const handleDeleteBreakTime = () => {
    dispatch(
      handleApptBreakTime({
        check: 'del',
        index,
      })
    );
  };
  return (
    <>
      <IconButton onClick={() => handleDeleteBreakTime()}>
        <DeleteIcon />
      </IconButton>
    </>
  );
};

const AddUpdateBreakTable = ({ data }) => {
  const tableColums = [
    {
      name: 'Start Time',
      sortable: false,
      minWidth: '30%',
      cell: (row, index) => (
        <>
          <Autocomplete
            fullWidth
            disableClearable={true}
            options={[]}
            sx={{
              fieldset: {
                border: 'none',
              },
            }}
            renderInput={(params) => {
              return <TextField {...params} variant="outlined" size="small" placeholder="Choose" />;
            }}
          />
          {/* <MuiAutoComplete
            name="start_time"
            label={t('Start Time')}
            disableClearable={true}
            isRequired={true}
            list={[]}
            isOptionEqualToValue={(option, value) => option?.time === value?.time}
            getOptionLabel={(option) => option?.time || ''}
          /> */}
        </>
      ),
      selector: (row) => row?.patientData?.name || '-',
    },
    {
      name: 'End Time',
      sortable: false,
      cell: (row, index) => (
        <>
          <Autocomplete
            fullWidth
            disableClearable={true}
            options={[]}
            sx={{
              fieldset: {
                border: 'none',
              },
            }}
            renderInput={(params) => {
              return <TextField {...params} variant="outlined" size="small" placeholder="Choose" />;
            }}
          />
          {/* <MuiAutoComplete
            name="end_time"
            label={t('End Time')}
            isRequired={true}
            disableClearable={true}
            list={[]}
            isOptionEqualToValue={(option, value) => option?.time === value?.time}
            getOptionLabel={(option) => option?.time || ''}
          /> */}
        </>
      ),
      selector: (row) => row?.patientData?.iqama_id_no || '-',
    },
    {
      name: 'Action',
      cell: (_, index) => <BreakTimeAction index={index} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <StyledDataTable
        title=""
        columns={tableColums}
        data={data}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
      />
    </>
  );
};

export default AddUpdateBreakTable;
