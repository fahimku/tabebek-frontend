import React, { useCallback } from 'react';
import SearchPatientInput from './SearchPatientInput';
// import PatientAssignServices from './PatientAssignServices';
import AssignedPatientsTableAction from './AssignedPatientsTableAction';
import { StyledDataTable } from 'src/services/shared/sharedStyle';

const AssignedPatientsTable = ({ data, formData, viewOnly }) => {
  const tableColums = [
    {
      name: '#',
      sortable: false,
      maxWidth: '1%',
      cell: (_, index) => `${index + 1}.`,
    },
    {
      name: 'Patient',
      sortable: false,
      minWidth: '30%',
      cell: (row, index) => <SearchPatientInput row={row} index={index} viewOnly={viewOnly} />,
      selector: (row) => row?.patientData?.name || '-',
    },
    {
      name: 'ID',
      sortable: false,
      selector: (row) => row?.patientData?.iqama_id_no || '-',
    },
    // {
    //   name: 'Phone',
    //   sortable: false,
    //   selector: (row) => row?.patientData?.phone || '-',
    // },
    {
      name: 'Action',
      cell: (_, index) => <AssignedPatientsTableAction index={index} viewOnly={viewOnly} />,
      allowOverflow: true,
      button: true,
    },
  ];

  // const ExpandedComponent = useCallback(
  //   ({ data }) => <PatientAssignServices formData={formData} selectedItem={data} />,
  //   []
  // );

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
        // expandableRows
        // expandableRowsComponent={ExpandedComponent}
      />
    </>
  );
};

export default AssignedPatientsTable;
