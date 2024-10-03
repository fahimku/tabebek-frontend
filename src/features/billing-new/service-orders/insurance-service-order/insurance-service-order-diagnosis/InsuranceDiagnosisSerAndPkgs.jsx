import React, { useCallback } from 'react';
import { Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { handleInsSOSelectedItems } from '../config/ServiceOrderInsuranceSlice';
import MultiSelectDropDown from 'src/components/ui/MuiMultiSelect';

const InnerPackageServices = ({ selectedItem }) => {
  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => `SER - ${row?.code}` || '',
    },
    {
      name: 'Desc.',
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
  ];
  return (
    <>
      <Box
        sx={{
          margin: '1rem',
          border: (t) => `1px solid ${t.palette.grey[300]}`,
          borderRadius: '10px',
        }}
      >
        <DataTable
          title=""
          columns={tableColums}
          data={selectedItem?.services || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
          dense
        />
      </Box>
    </>
  );
};

const InsuranceDiagnosisSerAndPkgs = () => {
  const dispatch = useDispatch();
  const { provisionalDiagnosisArr, insSelectedItems } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  // console.log({ insSelectedItems });

  const DiagonsisDropdown = ({ row, index }) => {
    const handleSelected = (value) => {
      var newArr = value?.map((i) => provisionalDiagnosisArr?.find((j) => j?.code_description === i));
      dispatch(handleInsSOSelectedItems({ index, value: newArr, check: 'provisionalDiagnosis' }));
    };
    return (
      <MultiSelectDropDown
        label={''}
        disabled={!provisionalDiagnosisArr?.length}
        options={
          provisionalDiagnosisArr && provisionalDiagnosisArr?.length > 0
            ? provisionalDiagnosisArr?.map(({ code_description }) => code_description)
            : []
        }
        selected={row?.diagnosis?.map((i) => i?.code_description || '') || []}
        setSelected={(value) => handleSelected(value)}
      />
    );
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell
          value={row?.type === 'Service' ? `SER - ${row?.code || ''}` : `PKG - ${row?.code || ''}` || ''}
        />
      ),
      selector: (row) => (row?.type === 'Service' ? `SER - ${row?.code}` : `PKG - ${row?.code}` || ''),
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Type',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.bill_type || ''} />,
      selector: (row) => row?.bill_type || '',
    },
    {
      name: 'Diagnosis',
      sortable: false,
      omit: false,
      selector: (row) => row?.diagnosis || '',
      cell: (row, index) => <DiagonsisDropdown row={row} index={index} />,
    },
  ];

  const ExpandedComponent = useCallback(({ data }) => <InnerPackageServices selectedItem={data} />, []);

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={insSelectedItems || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          expandableRows
          expandableRowDisabled={(row) => (row.services?.length > 0 ? false : true)}
          expandableRowsComponent={ExpandedComponent}
        />
      </Box>
    </>
  );
};

export default InsuranceDiagnosisSerAndPkgs;
