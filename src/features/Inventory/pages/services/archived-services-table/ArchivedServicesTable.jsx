import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { useSelector } from 'react-redux';
import ArchivedTableAction from './ArchivedTableAction';

const ArchivedServicesTable = () => {
  const dispatch = useDispatch();
  const { globalServiceList } = useSelector((state) => state.ApptClassSlice);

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
      selector: (row) => row?.name || '',
    },
    {
      name: 'Other Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.name || '',
    },
    {
      name: 'Service Description',
      sortable: false,
      omit: false,
      selector: (row) => row?.name || '',
    },
    {
      name: 'Service Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.name || '',
    },
    {
      name: 'Classification',
      sortable: false,
      omit: false,
      selector: (row) => row?.name || '',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => row?.name || '',
    },
    {
      name: 'Action',
      cell: (_, index) => <ArchivedTableAction index={index} />,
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

  return (
    <>
      <StyledDataTable
        columns={tableColums}
        data={globalServiceList}
        direction="auto"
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

export default ArchivedServicesTable;
