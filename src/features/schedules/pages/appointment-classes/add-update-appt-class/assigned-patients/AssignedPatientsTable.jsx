import React, { useCallback } from 'react';
import SearchPatientInput from './SearchPatientInput';
import PatientAssignServices from './PatientAssignServices';
import AssignedPatientsTableAction from './AssignedPatientsTableAction';
import { StyledDataTable } from 'src/services/shared/sharedStyle';

const AssignedPatientsTable = ({ data }) => {
  const tableColums = [
    {
      name: 'Patient',
      sortable: false,
      minWidth: '30%',
      cell: (row, index) => <SearchPatientInput row={row} index={index} />,
      selector: (row) => row?.patientData?.name || '-',
    },
    {
      name: 'ID',
      sortable: false,
      selector: (row) => row?.patientData?.iqama_id_no || '-',
    },
    {
      name: 'Phone',
      sortable: false,
      selector: (row) => row?.patientData?.phone || '-',
    },
    {
      name: 'Bill Type',
      sortable: false,
      selector: (row) => row?.patientData?.bill_type || '-',
    },
    {
      name: 'Action',
      cell: (_, index) => <AssignedPatientsTableAction index={index} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = useCallback(({ data }) => <PatientAssignServices selectedItem={data} />, []);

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
        expandableRows
        expandableRowsComponent={ExpandedComponent}
      />
    </>
  );
};

export default AssignedPatientsTable;
