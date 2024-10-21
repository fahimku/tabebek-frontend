import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { handleInprocessApprovals } from '../../config/ApprovalSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import ApprovalPkgServices from '../ApprovalPkgServices';

export const InporcessModalTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { inProcessSelectedArr } = useSelector((state) => state.ApprovalSlice);

  const tableColumns = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell
          value={
            row?.type === 'Service' || row?.type === 'Consultation'
              ? `SER - ${row?.code || ''}`
              : `PKG - ${row?.code || ''}` || ''
          }
        />
      ),
      selector: (row) => (row?.type === 'Service' ? `SER - ${row?.code}` : `PKG - ${row?.code}` || ''),
    },
    {
      name: 'Nphies Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.other_code || '',
    },
    {
      name: 'Description',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: 'Unit Price',
      sortable: false,
      omit: false,
      selector: (row) => row?.price || 0,
    },
    {
      name: 'Discount Amt.',
      sortable: false,
      omit: false,
      selector: (row) => row?.discount_amount || 0,
    },
    // {
    //   name: 'Vat Amt.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.quantity  || '',
    // },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => row?.net_amount || 0,
    },
    {
      name: 'Diagnosis',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.diagnosis?.map((i) => i?.icd_description || '').toString() || ''} />,
      selector: (row) => row?.diagnosis?.map((i) => i?.icd_description || '').toString() || '',
    },
  ];

  const handleRowSelected = React.useCallback(
    (state) => {
      if (state.selectedRows?.length > 0) {
        dispatch(
          handleInprocessApprovals({
            check: 'select',
            newArr: state.selectedRows,
          })
        );
      }
    },
    [inProcessSelectedArr]
  );

  const isSelectedRows = React.useCallback((row) => row?.id, []);

  const ExpandedComponent = React.useCallback(({ data }) => <ApprovalPkgServices selectedItem={data} />, []);

  return (
    <>
      <StyledDataTable
        title=""
        columns={tableColumns}
        data={tableData || []}
        direction="auto"
        responsive
        fixedHeader
        highlightOnHover
        pointerOnHover
        selectableRows
        selectableRowSelected={isSelectedRows}
        onSelectedRowsChange={handleRowSelected}
        expandableRows
        expandableRowDisabled={(row) => (row?.services?.length > 0 ? false : true)}
        expandableRowsComponent={ExpandedComponent}
      />
    </>
  );
};
