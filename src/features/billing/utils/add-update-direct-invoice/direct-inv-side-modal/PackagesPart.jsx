import React from 'react';
import DataTable from 'react-data-table-component';
import { IconButton, Tooltip } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { SinglePackageData } from 'src/features/billing/config/BillingApi';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { handleDirectInvTable } from '../config/DirectInvoiceSlice';
import { useParams } from 'react-router-dom';
import { handleInvActivityLogs } from 'src/features/billing/config/BillingSlice';

const PackagesPart = ({ data, filters, handlePerRowsChange, handlePageChange, totalRows, loading, patientData }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { directInvoiceObj } = useSelector((state) => state.CreateInvoiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { invoice_add_package } = roleHasPermissionList;

  const handleAdd = (item) => {
    if (invoice_add_package?.add) {
      if (id) {
        dispatch(
          handleInvActivityLogs({
            check: 'addUpdate',
            id: `package_added_id`,
            newLog: `New Package ${item?.package_description_english} added`,
          })
        );
      }
      const body = {
        patient_id: {
          id: patientData?.id,
        },
        bill_type: patientData?.bill_type,
        package_id: item.id,
      };

      dispatch(SinglePackageData(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleDirectInvTable({
                check: 'add',
                item,
                listType: 'Package',
                singlePkgServiceList: data?.data,
              })
            );
            dispatch(
              handleDirectInvTable({
                check: 'cashEdit',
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
        paginationComponent={CustomTablePagination}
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
        customStyles={customStyles}
      />
    </>
  );
};

export default PackagesPart;
