import { Box, IconButton } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
// import { handleDocBreakTimeList,  } from '';
import { handleSlots } from '../config/BreakTimeSlice';
import { toSeconds } from 'src/constants/helper';
import CustomTimePicker from 'src/components/ui/CustomTimePicker';

const listFunc = (lastOne, list, check) => {
  var timeList = [];
  if (!lastOne) return list;
  else if (list?.length !== 0) {
    list?.map((bItem) => {
      var newObj = {
        time: bItem?.time,
        status: bItem?.status,
      };
      if (toSeconds(`${lastOne}:00`) <= toSeconds(`${bItem?.time}:00`) && check === 'open') {
        newObj.status = bItem?.status;
      } else if (toSeconds(`${lastOne}:00`) >= toSeconds(`${bItem?.time}:00`) && check === 'inner') {
        newObj.status = bItem?.status;
      } else {
        newObj.status = true;
      }
      timeList.push(newObj);
    });
    return timeList;
  }
};

const BreakStartTime = ({ row, index }) => {
  const dispatch = useDispatch();
  const { breakTimeTableList, selectedBreakTime } = useSelector((state) => state?.DocBreakTimeSlice);

  const [search, setSearch] = useState('');
  const [timeList, setTimeList] = useState([]);

  const lastOne = selectedBreakTime[index - 1];
  useEffect(() => {
    setTimeList(listFunc(lastOne?.end_time?.time, breakTimeTableList, 'open'));
  }, [selectedBreakTime]);

  // console.log(timeList);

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
    <CustomTimePicker
      label={t('')}
      timeValue={row.start_time}
      getValue={(newValue) => {
        dispatch(
          handleSlots({
            check: 'EDIT',
            value: newValue,
            index,
            target: 'start_time',
          })
        );
      }}
    />

    // <Box sx={inputStyle}>
    //   <MuiAutoComplete
    //     label=""
    //     disableClearable={true}
    //     list={timeList || []}
    //     getOptionDisabled={(option) => option.status}
    //     isOptionEqualToValue={(option, value) => option.time === value.time}
    //     getOptionLabel={(option) => option?.time || ''}
    //     inputValue={search}
    //     onInputChange={(newValue) => setSearch(newValue)}
    //     value={row?.start_time}
    //     changehandler={(newValue) => handleStartTime(newValue)}
    //     onOpen={() => {
    //       if (row?.end_time?.time) {
    //         setTimeList(listFunc(row?.end_time?.time, breakTimeTableList, 'inner'));
    //       }
    //     }}
    //   />
    // </Box>
  );
};

const BreakEndTime = ({ row, index }) => {
  const dispatch = useDispatch();
  const { breakTimeTableList } = useSelector((state) => state?.DocBreakTimeSlice);
  const [search, setSearch] = useState('');

  var timeList = [];
  if (breakTimeTableList?.length !== 0) {
    breakTimeTableList?.map((bItem) => {
      var newObj = {
        time: bItem?.time,
        status: bItem?.status,
      };
      if (toSeconds(`${bItem?.time}:00`) <= toSeconds(`${row?.start_time?.time}:00`)) {
        newObj.status = true;
      } else {
        newObj.status = false;
      }
      timeList.push(newObj);
    });
  }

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
    <CustomTimePicker
      label={t('')}
      timeValue={row.end_time}
      getValue={(newValue) => {
        dispatch(
          handleSlots({
            check: 'EDIT',
            value: newValue,
            index,
            target: 'end_time',
          })
        );
      }}
    />
  );
};

const BreakTimeAction = ({ index }) => {
  const dispatch = useDispatch();
  const handleDeleteBreakTime = () => {
    dispatch(
      handleSlots({
        check: 'DELETE',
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
  const { slots } = useSelector((s) => s.BreakTimeSlice);
  const dispatch = useDispatch();
  const tableColums = [
    {
      name: 'Start Time',
      sortable: false,

      cell: (row, index) => <BreakStartTime row={row} index={index} />,
      selector: (row) => row?.start_time?.start_time || '-',
    },
    {
      name: 'End Time',
      sortable: false,

      cell: (row, index) => <BreakEndTime row={row} index={index} />,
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
      cell: (row, index) => (
        <input
          type="color"
          value={row.color}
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
      ),
    },
    {
      name: 'Action',
      minWidth: '3rem',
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

// <Box sx={inputStyle}>
//   <MuiTextField
//     label=""
//     type={'color'}
//     inputValue={row.color}
//     changehandler={(newValue) => {
//       dispatch(
//         handleSlots({
//           check: 'EDIT',
//           value: newValue,
//           index,
//           target: 'color',
//         })
//       );
//     }}
//   />
// </Box>