import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { handleClassAvailabilityTable } from '../../config/ApptClassSlice';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import ClassAvailabilityTableAction from './ClassAvailabilityTableAction';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import moment from 'moment';
import CustomTimePicker from 'src/components/ui/CustomTimePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiChip from 'src/components/form/MuiChip';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import DatePicker from 'react-datepicker';
import { Box } from '@mui/material';

const ClassRecurrStaff = ({ row, index }) => {
  const dispatch = useDispatch();
  const { classPractitionerList } = useSelector((state) => state.ApptClassSlice);
  const { control, setValue, watch } = useForm({
    defaultValues: {
      recurr_staff_id: '',
    },
  });

  useEffect(() => {
    setValue('recurr_staff_id', row?.selectedDoc);
  }, [row?.selectedDoc]);

  const handleSChange = (newValue) => {
    setValue('recurr_staff_id', newValue);
    dispatch(
      handleClassAvailabilityTable({
        check: 'doc',
        index,
        newValue,
      })
    );
  };
  return (
    <Box
      sx={{
        width: '100%',
      }}
    >
      <MuiAutoComplete
        name="recurr_staff_id"
        label=""
        list={classPractitionerList || []}
        disableClearable={true}
        // disabled={viewOnly}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.name || ''}
        changehandler={(newValue) => handleSChange(newValue)}
        control={control}
        rules={{
          required: false,
        }}
      />
    </Box>
  );
};

const ClassRecurrDate = ({ row, index }) => {
  const dispatch = useDispatch();

  const handleDChange = (newValue) => {
    dispatch(
      handleClassAvailabilityTable({
        check: 'date',
        index,
        newValue,
      })
    );
  };
  return (
    <Box
      sx={{
        width: '100%',
      }}
    >
      <CustomDatePicker label="">
        <DatePicker
          selected={row?.date}
          onChange={(date) => handleDChange(date)}
          className="custom-date-picker"
          // disabled={viewOnly}
          dateFormat="dd/MM/yyyy"
          placeholderText="DD/MM/YYYY"
          // isClearable
        />
      </CustomDatePicker>
    </Box>
  );
};

const ClassRecurrStartTime = ({ row, index }) => {
  const dispatch = useDispatch();

  const handleSTime = (newValue) => {
    var durationMinutes = row?.duration;
    var startTime = moment(newValue, 'h:mm A');
    var endTime = startTime.clone().add(durationMinutes, 'minutes');
    var endTimeStr = endTime.format('hh:mm A');
    dispatch(
      handleClassAvailabilityTable({
        check: 'singleTableTime',
        index,
        newValue,
        endTime: endTimeStr,
      })
    );
  };

  return <CustomTimePicker label="" timeValue={row?.start_time} getValue={(newValue) => handleSTime(newValue)} />;
};

const ClassRecurrDuration = ({ row, index }) => {
  const dispatch = useDispatch();
  const { control, setValue, watch } = useForm({
    defaultValues: {
      recurr_duration: '',
    },
  });

  useEffect(() => {
    setValue('recurr_duration', row?.duration);
  }, [row?.duration]);

  const handleDChange = (newValue) => {
    var startTime = moment(row.start_time, 'h:mm A');
    var endTime = startTime.clone().add(newValue, 'minutes');
    var endTimeStr = endTime.format('hh:mm A');
    dispatch(
      handleClassAvailabilityTable({
        check: 'duration',
        index,
        newValue,
        endTime: endTimeStr,
      })
    );
  };

  return (
    <>
      <Box
        sx={{
          width: '100%',
        }}
      >
        <MuiAutoComplete
          name="recurr_duration"
          label=""
          disableClearable={true}
          list={[15, 30, 45, 60, 75, 120]}
          isOptionEqualToValue={(option, value) => option === value}
          getOptionLabel={(option) => option || ''}
          changehandler={(newValue) => handleDChange(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Box>
    </>
  );
};

const ClassRecurrEndTime = ({ row, index }) => {
  return (
    <CustomTimePicker
      label=""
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

const ApptClassAvailabilityTable = ({ data, watch, viewOnly }) => {
  const dispatch = useDispatch();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const logedBuID = logedinBusinessunitList[0]?.id;

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      grow: '0',
      minWidth: '3.4rem',
      selector: (_, index) => `${index + 1}.`,
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row, index) => <ClassRecurrStaff row={row} index={index} />,
      selector: (row) => row?.practitioner_name || '-',
    },
    {
      name: 'Date',
      omit: false,
      cell: (row, index) => <ClassRecurrDate row={row} index={index} />,
      selector: (row) => moment(row?.date).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Start Time',
      sortable: false,
      cell: (row, index) => <ClassRecurrStartTime row={row} index={index} />,
      selector: (row) => row?.start_time || '-',
    },
    {
      name: 'Duration',
      sortable: false,
      cell: (row, index) => <ClassRecurrDuration row={row} index={index} />,
      selector: (row) => row?.end_time || '-',
    },
    {
      name: 'End Time',
      sortable: false,
      cell: (row, index) => <ClassRecurrEndTime row={row} index={index} />,
      selector: (row) => row?.end_time || '-',
    },
    {
      name: 'Status',
      omit: false,
      grow: '0',
      minWidth: '7rem',
      cell: (row) => {
        const bgC = !row?.isAvailable ? 'rgba(255, 86, 48, 0.16)' : 'rgba(34, 197, 94, 0.16)';
        return (
          <MuiChip
            color={row?.isAvailable ? '#00be38' : 'red'}
            bgColor={bgC}
            label={row?.isAvailable ? 'Available' : 'Not Available'}
          />
        );
      },
      selector: (row) => 'Available',
    },
    {
      name: 'Action',
      sortable: false,
      omit: false,
      grow: '0',
      minWidth: '4.5rem',
      selector: (row, index) => <ClassAvailabilityTableAction row={row} index={index} />,
    },
  ];

  return (
    <>
      <StyledDataTable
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

export default ApptClassAvailabilityTable;
