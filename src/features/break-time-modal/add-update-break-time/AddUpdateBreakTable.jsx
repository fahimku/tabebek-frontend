import { Box, IconButton } from '@mui/material';
import React from 'react';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import { handleSlots } from '../config/BreakTimeSlice';
import CustomTimePicker from 'src/components/ui/CustomTimePicker';
import { toast } from 'react-toastify';
import moment from 'moment';

const BreakStartTime = ({ row, index, changeBreakTime }) => {
  const dispatch = useDispatch();

  const handleBreakStartTime = (newValue) => {
    dispatch(
      handleSlots({
        check: 'EDIT',
        value: newValue,
        index,
        target: 'start_time',
      })
    );
    var durationMinutes = row?.duration;
    var startTime = moment(newValue, 'h:mm A');
    var endTime = startTime.clone().add(durationMinutes, 'minutes');
    var endTimeStr = endTime.format('hh:mm A');
    dispatch(
      handleSlots({
        check: 'EDIT',
        value: endTimeStr,
        index,
        target: 'end_time',
      })
    );
    changeBreakTime()
  };

  return (
    <CustomTimePicker
      label={t('')}
      timeValue={row?.start_time}
      getValue={(newValue) => handleBreakStartTime(newValue)}
    />
  );
};

const BreakDuration = ({ row, index, changeBreakTime }) => {
  const dispatch = useDispatch();

  const handleDurationChange = (newValue) => {
    // var dValue = newValue % 5 === 0 ? newValue : Math.ceil(newValue / 5) * 5;
    // console.log({ dValue, newValue });
    dispatch(
      handleSlots({
        check: 'EDIT',
        value: newValue,
        index,
        target: 'duration',
      })
    );
    var startTime = moment(row.start_time, 'h:mm A');
    var endTime = startTime.clone().add(newValue, 'minutes');
    var endTimeStr = endTime.format('hh:mm A');

    dispatch(
      handleSlots({
        check: 'EDIT',
        value: endTimeStr,
        index,
        target: 'end_time',
      })
    );
    changeBreakTime()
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

const BreakEndTime = ({ row, index }) => {
  return (
    <CustomTimePicker
      label={t('')}
      timeValue={row.end_time}
      disabled={true}
    // getValue={(newValue) => {
    //   dispatch(
    //     handleSlots({
    //       check: 'EDIT',
    //       value: newValue,
    //       index,
    //       target: 'end_time',
    //     })
    //   );
    // }}
    />
  );
};

const BreakTimeAction = ({ index, setAvailabiltyBreakTime }) => {
  const dispatch = useDispatch();
  const handleDeleteBreakTime = () => {
    dispatch(
      handleSlots({
        check: 'DELETE',
        index,
      })
    );
    setAvailabiltyBreakTime(false)
  };
  return (
    <>
      <IconButton onClick={() => handleDeleteBreakTime()}>
        <DeleteIcon />
      </IconButton>
    </>
  );
};

const AddUpdateBreakTable = ({ changeBreakTime, setAvailabiltyBreakTime }) => {
  const { slots } = useSelector((s) => s.BreakTimeSlice);
  const dispatch = useDispatch();
  const tableColums = [
    {
      name: 'Start Time',
      sortable: false,
      cell: (row, index) => <BreakStartTime row={row} index={index} changeBreakTime={changeBreakTime} />,
      selector: (row) => row?.start_time || '-',
    },
    {
      name: 'Duration',
      sortable: false,
      cell: (row, index) => <BreakDuration row={row} index={index} changeBreakTime={changeBreakTime} />,
      selector: (row) => row?.end_time || '-',
    },
    {
      name: 'End Time',
      sortable: false,
      cell: (row, index) => <BreakEndTime row={row} index={index} />,
      selector: (row) => row?.end_time || '-',
    },
    {
      name: 'Reason',
      sortable: false,
      minWidth: '4rem',
      cell: (row, index) => (
        <Box sx={inputStyle}>
          <MuiTextField
            label=""
            placeholder={'Reason...'}
            inputValue={row?.reason}
            changehandler={(newValue) => {
              dispatch(
                handleSlots({
                  check: 'EDIT',
                  value: newValue,
                  index,
                  target: 'reason',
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
      cell: (row, index) => {
        return (
          <input
            type="color"
            id={`break_color_${index}`}
            value={row?.color || '#ff4d4dad'}
            onChange={(e) => {
              dispatch(
                handleSlots({
                  check: 'EDIT',
                  value: e.target.value,
                  index,
                  target: 'color',
                })
              );
            }}
          />
        );
      },
    },
    {
      name: 'Action',
      minWidth: '3.5rem',
      cell: (_, index) => <BreakTimeAction index={index} setAvailabiltyBreakTime={setAvailabiltyBreakTime} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <StyledDataTable
        title=""
        columns={tableColums}
        data={slots}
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
