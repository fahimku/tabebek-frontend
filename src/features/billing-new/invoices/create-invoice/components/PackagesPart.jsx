import React from 'react';
import DataTable from 'react-data-table-component';
import { IconButton, Tooltip } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { SinglePackageData } from 'src/features/billing/config/BillingApi';
import { handleCreateInvTable } from '../config/CreateInvoiceSlice';
import { dataTableStyle } from 'src/services/shared/sharedStyle';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination from 'src/components/ui/DataTablePagination';

const PackagesPart = ({ data, filters, handlePerRowsChange, handlePageChange, totalRows, loading, invType }) => {
  const dispatch = useDispatch();
  const { invoiceDataObj } = useSelector((state) => state.CreateInvoiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { invoice_add_package } = roleHasPermissionList;

  const handleAdd = (item) => {
    if (invoice_add_package?.add) {
      const body = {
        patient_id: {
          id: invoiceDataObj?.patient_id,
        },
        bill_type: invoiceDataObj?.patient_type,
        package_id: item.id,
      };

      dispatch(SinglePackageData(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleCreateInvTable({
                check: 'add',
                item,
                listType: 'Package',
                singlePkgServiceList: data?.data,
              })
            );
            dispatch(
              handleCreateInvTable({
                check: invType,
              })
            );
          }
        });
    }
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      fixed: true,
      selector: (row) => row?.package_code,
    },
    {
      name: 'Desc.',
      sortable: false,
      fixed: true,
      selector: (row) => row?.package_description_english,
    },
    {
      name: 'price',
      sortable: false,
      fixed: true,
      selector: (row) => row?.price,
    },
    {
      name: 'Action',
      cell: (row, index) => (
        <Tooltip placement="left" title={invoice_add_package?.add ? 'add' : "you don't have permission"}>
          <IconButton
            onClick={() => handleAdd(row)}
            sx={{
              ':hover': {
                color: (t) => t.palette.primary.main,
              },
            }}
          >
            <AddBoxIcon size="small" row={row} />
          </IconButton>
        </Tooltip>
      ),
      allowOverflow: true,
      button: true,
      fixed: true,
    },
  ];

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={data}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={DataTablePagination}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={dataTableStyle}
      />
    </>
  );
};

export default PackagesPart;
