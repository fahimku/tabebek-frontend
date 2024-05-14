import React from 'react';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import ClassAvailabilityTableAction from './ClassAvailabilityTableAction';
import moment from 'moment';
import MuiChip from 'src/components/form/MuiChip';
import { fTimeString } from 'src/utils/formatTime';

const ApptClassAvailabilityTable = ({ data }) => {
  console.log({ data });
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
      selector: (row) => fTimeString(row?.start_time) || '-',
    },
    {
      name: 'Duration',
      sortable: false,
      selector: (row) => row?.duration || '-',
    },
    {
      name: 'End Time',
      sortable: false,
      selector: (row) => fTimeString(row?.end_time) || '-',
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
