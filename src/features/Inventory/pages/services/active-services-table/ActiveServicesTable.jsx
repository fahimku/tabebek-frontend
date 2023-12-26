import React, { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { useSelector } from 'react-redux';
import ActiveTableAction from './ActiveTableAction';
import DataTable from 'react-data-table-component';
import MuiTextField from 'src/components/form/MuiTextField';
import { Grid } from '@mui/material';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';

const ActiveServicesTable = ({ tableData, filters }) => {
  const dispatch = useDispatch();

  const handleService = (data, index) => {
    // dispatch(
    //   handleGlobalServices({
    //     check: 'serviceData',
    //     newObj: data,
    //     index,
    //   })
    // );
  };

  const tableColums = [
    {
      name: 'Service Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.code || '',
    },
    {
      name: 'Nphies Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.nphies_code || '',
    },
    {
      name: 'Service Description',
      sortable: false,
      omit: false,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Service Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.service_type || '',
    },
    {
      name: 'Classification',
      sortable: false,
      omit: false,
      selector: (row) => row?.classification_information?.name || '',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => row?.price || '',
    },
    {
      name: 'Action',
      cell: (row, index) => <ActiveTableAction index={index} selectedItem={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const handleAddService = () => {
    // dispatch(
    //   handleGlobalServices({
    //     check: 'addService',
    //   })
    // );
  };

  const handleRowSelected = useCallback((state) => {
    // dispatch(
    //   handleCreateInvTable({
    //     check: 'checkUnCheckList',
    //     selectedRows: state.selectedRows,
    //   })
    // );
    // dispatch(
    //   handleCreateInvTable({
    //     check: 'cashEdit',
    //   })
    // );
  }, []);

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        onSelectedRowsChange={handleRowSelected}
        selectableRows
        // selectableRowsNoSelectAll={true}
        // selectableRowSelected={isSelectedRows}
        customStyles={customStyles}
      />
    </>
  );
};

export default ActiveServicesTable;
