import { Box, IconButton } from '@mui/material';
import React, { useState } from 'react';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import { handleDocBreakTimeList } from '../config/DocBreakTimeSlice';

const BreakStartTime = ({ row, index }) => {
  const dispatch = useDispatch();
  const { breakTimeTableList } = useSelector((state) => state?.DocBreakTimeSlice);
  const [search, setSearch] = useState('');

  const handleStartTime = (newValue) => {
    dispatch(
      handleDocBreakTimeList({
        check: 'startTime',
        value: newValue,
        index,
      })
    );
  };
  return (
    <Box sx={inputStyle}>
      <MuiAutoComplete
        label=""
        disableClearable={true}
        list={breakTimeTableList || []}
        //   disabled={!watch('sub_speciality_id')}
        isOptionEqualToValue={(option, value) => option.time === value.time}
        getOptionLabel={(option) => option?.time || ''}
        inputValue={search}
        onInputChange={(newValue) => setSearch(newValue)}
        value={row?.start_time}
        changehandler={(newValue) => handleStartTime(newValue)}
      />
    </Box>
  );
};

const BreakEndTime = ({ row, index }) => {
  const dispatch = useDispatch();
  const { breakTimeTableList } = useSelector((state) => state?.DocBreakTimeSlice);
  const [search, setSearch] = useState('');

  const handleEndTime = (newValue) => {
    dispatch(
      handleDocBreakTimeList({
        check: 'endTime',
        value: newValue,
        index,
      })
    );
  };
  return (
    <Box sx={inputStyle}>
      <MuiAutoComplete
        label=""
        disableClearable={true}
        list={breakTimeTableList || []}
        //   disabled={!watch('sub_speciality_id')}
        isOptionEqualToValue={(option, value) => option.time === value.time}
        getOptionLabel={(option) => option?.time || ''}
        inputValue={search}
        onInputChange={(newValue) => setSearch(newValue)}
        value={row?.end_time}
        changehandler={(newValue) => handleEndTime(newValue)}
      />
    </Box>
  );
};

const BreakTimeAction = ({ index }) => {
  const dispatch = useDispatch();
  const handleDeleteBreakTime = () => {
    dispatch(
      handleDocBreakTimeList({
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
  const dispatch = useDispatch();
  const tableColums = [
    {
      name: 'Start Time',
      sortable: false,
      minWidth: '7rem',
      cell: (row, index) => <BreakStartTime row={row} index={index} />,
      selector: (row) => row?.start_time?.start_time || '-',
    },
    {
      name: 'End Time',
      sortable: false,
      minWidth: '7rem',
      cell: (row, index) => <BreakEndTime row={row} index={index} />,
      selector: (row) => row?.end_time?.end_time || '-',
    },
    {
      name: 'Reason',
      sortable: false,
      minWidth: '10rem',
      cell: (row, index) => (
        <Box sx={inputStyle}>
          <MuiTextField
            label=""
            inputValue={row?.reason}
            changehandler={(newValue) => {
              dispatch(
                handleDocBreakTimeList({
                  check: 'breakReason',
                  value: newValue,
                  index,
                })
              );
            }}
          />
        </Box>
      ),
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

const inputStyle = {
  width: '100%',
  fieldset: {
    border: 'none',
  },
};
