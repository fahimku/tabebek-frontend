import React, { useState } from 'react';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import ClassAvailabilityTableAction from './ClassAvailabilityTableAction';
import moment from 'moment';
import MuiChip from 'src/components/form/MuiChip';
import { fTimeString } from 'src/utils/formatTime';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { Button, MenuItem } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import DropDown from 'src/components/ui/DropDown';
import { handleClassAvailabilityTable } from '../../config/ApptClassSlice';
import { useParams } from 'react-router-dom';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const TableApptStatus = ({ selectedItem, index }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);

  const [show1, setShow1] = useState(null);

  const handleStatus = (item) => {
    setShow1(null);

    dispatch(
      handleClassAvailabilityTable({
        check: 'apptStatus',
        value: item,
        index,
      })
    );
  };

  return (
    <>
      <Button
        variant="outlined"
        disabled={id}
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          // width: '100%',
          height: '27px',
          fontSize: '11px',
          textTransform: 'capitalize',
          color: `${selectedItem?.appt_status_information?.colour} !important`,
          border: `1px solid ${selectedItem?.appt_status_information?.colour} !important`,
          '&:hover': {
            border: `1px solid ${selectedItem?.appt_status_information?.colour} !important`,
          },

          '& .MuiButton-endIcon>*:nth-of-type(1)': {
            fontSize: '11px',
          },
        }}
        onClick={(event) => {
          setShow1(event.currentTarget);
        }}
        endIcon={<KeyboardArrowDownIcon />}
      >
        {selectedItem?.appt_status_information?.name}
      </Button>
      <DropDown control={show1} ddWidth="6rem" setcontrol={setShow1} mtop="1.7rem">
        {apptStatusList?.map((item) => (
          <MenuItem
            sx={{
              fontSize: '14px !important',
              width: '6rem',
              color:
                selectedItem?.appointment_status === item?.id
                  ? selectedItem?.appt_status_information?.font_colour
                  : '#000',
              backgroundColor:
                selectedItem?.appointment_status === item?.id ? selectedItem?.appt_status_information?.colour : '',
              '&:hover': {
                backgroundColor:
                  selectedItem?.appointment_status === item?.id ? selectedItem?.appt_status_information?.colour : '',
                color:
                  selectedItem?.appointment_status === item?.id
                    ? selectedItem?.appt_status_information?.font_colour
                    : '#000',
              },
            }}
            onClick={() => handleStatus(item)}
          >
            {item?.name}
          </MenuItem>
        ))}
      </DropDown>
    </>
  );
};

const ApptClassAvailabilityTable = ({ data }) => {
  // console.log({ data });
  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      // grow: '0',
      minWidth: '3.4rem',
      selector: (_, index) => `${index + 1}.`,
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.practitioner_name || '-'} />,
      selector: (row) => row?.practitioner_name || '-',
    },
    {
      name: 'Date',
      omit: false,
      selector: (row) => moment(row?.date).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Start Time',
      sortable: false,
      selector: (row) => row?.start_time,
    },
    {
      name: 'Duration',
      sortable: false,
      selector: (row) => row?.duration || '-',
    },
    {
      name: 'End Time',
      sortable: false,
      selector: (row) => row?.end_time || '-',
    },
    {
      name: 'Appt. Status',
      omit: false,
      minWidth: '8rem',
      cell: (row, index) => <TableApptStatus selectedItem={row} index={index} />,
    },
    {
      name: 'Status',
      omit: false,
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
