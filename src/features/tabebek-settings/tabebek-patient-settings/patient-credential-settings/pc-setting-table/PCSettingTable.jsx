import React, { useCallback, useEffect, useState } from 'react';
import PcSettingTableAction from './PcSettingTableAction';
import DataTable from 'react-data-table-component';
import { t } from 'i18next';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import moment from 'moment';
import { fPatientName } from 'src/utils/formatPatientName';
import { handlePCUsersTable } from '../../config/TabebekPatientSettingSlice';

const InnerUsersTable = ({ selectedItem }) => {
  const tableColums = [
    {
      name: t('Name'),
      sortable: false,
      omit: false,
      cell: (row) => row?.name || '',
    },
    {
      name: t('Password'),
      sortable: false,
      omit: false,
      selector: (row) => '************',
    },
    {
      name: t('Expiry Date'),
      sortable: false,
      omit: false,
      selector: (row) => moment(row?.expiry_date).format('DD-MM-YYYY') || '-',
    },
  ];
  return (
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
        data={selectedItem?.users || []}
        pagination
        paginationServer
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        highlightOnHover
        pointerOnHover
        dense
        customStyles={customStyles}
      />
    </Box>
  );
};

const PCSettingTable = ({ filters, tableData, setShow }) => {
  const dispatch = useDispatch();

  const handleEdit = (row) => {
    setShow(true);
    dispatch(
      handlePCUsersTable({
        check: 'SINGLE_DATA',
        newObj: row,
      })
    );
  };
  const tableColums = [
    {
      name: t('Patient'),
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleEdit(row)}>
            {fPatientName(row)}
          </Box>
        );
      },
    },
    {
      name: t('Created By'),
      sortable: false,
      omit: false,
      selector: (row) => row?.created_by_information?.name || '-',
    },
    {
      name: t('action'),
      cell: (row) => <PcSettingTableAction row={row} setShow={setShow} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = useCallback(({ data }) => <InnerUsersTable selectedItem={data} />, []);

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationServer
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        highlightOnHover
        pointerOnHover
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        customStyles={customStyles}
      />
    </>
  );
};

export default PCSettingTable;
