import React, { useCallback } from 'react';
import { StyledDataTable } from 'src/services/shared/sharedStyle';

const BreakTimeTable = ({ data }) => {
  const tableColums = [
    {
      name: 'Patient',
      sortable: false,
      minWidth: '30%',
      //   cell: (row, index) => <SearchPatientInput row={row} index={index} />,
      selector: (row) => row?.patientData?.name || '-',
    },
    {
      name: 'ID',
      sortable: false,
      selector: (row) => row?.patientData?.iqama_id_no || '-',
    },
    {
      name: 'Action',
      //   cell: (_, index) => <AssignedPatientsTableAction index={index} />,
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

export default BreakTimeTable;
