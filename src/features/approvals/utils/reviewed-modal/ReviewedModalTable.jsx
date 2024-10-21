import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { handleReviewedApprovals } from '../../config/ApprovalSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import ApprovalPkgServices from '../ApprovalPkgServices';

export const ReviewedModalTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { reviewedSelectedArr } = useSelector((state) => state.ApprovalSlice);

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
  ];

  const handleRowSelected = React.useCallback(
    (state) => {
      if (state.selectedRows?.length > 0) {
        dispatch(
          handleReviewedApprovals({
            check: 'select',
            newArr: state.selectedRows,
          })
        );
      }
    },
    [reviewedSelectedArr]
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
