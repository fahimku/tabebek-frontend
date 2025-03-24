import { Box, IconButton } from '@mui/material';
import React from 'react';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import { handleBreakRecurring } from '../config/BreakTimeSlice';
import CustomTimePicker from 'src/components/ui/CustomTimePicker';
import moment from 'moment';

const BreakStartTime = ({ row, index, selectedDate }) => {
  const dispatch = useDispatch();

  const handleBreakStartTime = (newValue) => {
    dispatch(
      handleBreakRecurring({
        check: 'EDIT',
        value: newValue,
        index,
        target: 'start_time',
        selectedDate,
      })
    );
    var durationMinutes = row?.duration;
    var startTime = moment(newValue, 'h:mm A');
    var endTime = startTime.clone().add(durationMinutes, 'minutes');
    var endTimeStr = endTime.format('hh:mm A');
    dispatch(
      handleBreakRecurring({
        check: 'EDIT',
        value: endTimeStr,
        index,
        target: 'end_time',
        selectedDate,
      })
    );
  };

  return (
    <CustomTimePicker
      label={t('')}
      timeValue={row.start_time}
      getValue={(newValue) => handleBreakStartTime(newValue)}
    />
  );
};

const BreakDuration = ({ row, index, selectedDate }) => {
  const dispatch = useDispatch();

  const handleDurationChange = (newValue) => {
    if (newValue <= 0) return;
    dispatch(
      handleBreakRecurring({
        check: 'EDIT',
        value: newValue,
        index,
        target: 'duration',
        selectedDate,
      })
    );
    var startTime = moment(row.start_time, 'h:mm A');
    var endTime = startTime.clone().add(newValue, 'minutes');
    var endTimeStr = endTime.format('hh:mm A');

    dispatch(
      handleBreakRecurring({
        check: 'EDIT',
        value: endTimeStr,
        index,
        target: 'end_time',
        selectedDate,
      })
    );
  };

  return (
    <>
      <MuiTextField
        label=""
        type="number"
        inputValue={row?.duration}
        changehandler={(newValue) => handleDurationChange(newValue)}
        handleBlur={(newValue) => {
          var dValue = newValue % 5 === 0 ? newValue : Math.ceil(newValue / 5) * 5;
          handleDurationChange(dValue);
        }}
      />
    </>
  );
};

const BreakEndTime = ({ row, index, selectedDate }) => {
  const dispatch = useDispatch();

  return (
    <CustomTimePicker
      label={t('')}
      timeValue={row.end_time}
      disabled={true}
      // getValue={(newValue) => {
      //   dispatch(
      //     handleBreakRecurring({
      //       check: 'EDIT',
      //       value: newValue,
      //       index,
      //       target: 'end_time',
      //       selectedDate,
      //     })
      //   );
      // }}
    />
  );
};

const BreakTimeAction = ({ index, selectedDate }) => {
  const dispatch = useDispatch();
  const handleDeleteBreakTime = () => {
    dispatch(
      handleBreakRecurring({
        check: 'DELETE',
        index,
        selectedDate,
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

const BreakRecurringTimeTable = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const tableColums = [
    {
      name: 'Start Time',
      sortable: false,
      cell: (row, index) => <BreakStartTime row={row} index={index} selectedDate={selectedItem?.break_date} />,
      selector: (row) => row?.start_time?.start_time || '-',
    },
    {
      name: 'Duration',
      sortable: false,
      cell: (row, index) => <BreakDuration row={row} index={index} selectedDate={selectedItem?.break_date} />,
      selector: (row) => row?.end_time || '-',
    },
    {
      name: 'End Time',
      sortable: false,
      cell: (row, index) => <BreakEndTime row={row} index={index} selectedDate={selectedItem?.break_date} />,
      selector: (row) => row?.end_time?.end_time || '-',
    },
    {
      name: 'Reason',
      sortable: false,
      minWidth: '4rem',
      cell: (row, index) => (
        <Box sx={inputStyle}>
          <MuiTextField
            label=""
            placeholder="Reason..."
            inputValue={row?.reason}
            changehandler={(newValue) => {
              dispatch(
                handleBreakRecurring({
                  check: 'EDIT',
                  value: newValue,
                  index,
                  target: 'reason',
                  selectedDate: selectedItem?.break_date,
                })
              );
            }}
          />
        </Box>
      ),
    },
    {
      name: 'Color',
      sortable: false,
      minWidth: '8rem',
      maxWidth: '4rem',
      cell: (row, index) => (
        <input
          type="color"
          value={row.color}
          onChange={(e) => {
            dispatch(
              handleBreakRecurring({
                check: 'EDIT',
                value: e.target.value,
                index,
                target: 'color',
                selectedDate: selectedItem?.break_date,
              })
            );
          }}
        />
      ),
    },
    {
      name: 'Action',
      //   minWidth: '3rem',
      cell: (_, index) => <BreakTimeAction index={index} selectedDate={selectedItem?.break_date} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <Box
        sx={{
          padding: '1rem',
        }}
      >
        <StyledDataTable
          title=""
          columns={tableColums}
          data={selectedItem?.date_break_time}
          direction="auto"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
        />
      </Box>
    </>
  );
};

export default BreakRecurringTimeTable;

const inputStyle = {
  width: '100%',
  fieldset: {
    border: 'none',
  },
};
