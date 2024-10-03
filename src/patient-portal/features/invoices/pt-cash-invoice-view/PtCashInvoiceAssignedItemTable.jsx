import React, { useState } from 'react';
import { Box } from '@mui/material';
import { t } from 'i18next';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';

import { fNumber } from 'src/utils/formatNumber';

import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';

import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const PtCashInvoiceAssignedItemTable = ({ tableData }) => {
  const [open, setOpen] = useState(false);

  const [omittedColumns, setOmittedColumns] = useState([]);

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`SER - ${row?.code || ''}` || ''} />,
    },
    {
      name: t('desc'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('price'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.price) || 0,
    },
    {
      name: t('qty'),
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || 0,
      cell: (row) => row?.quantity,
    },
    {
      name: t('gross_amt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.gross_amount) || 0,
    },
    {
      name: t('discount'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
    },
    {
      name: `${t('vat')}(%)`,
      sortable: false,
      omit: false,
      selector: (row) => {
        var tax = row?.tax ? row?.tax : row?.tax_information?.precentage || row?.vat;
        return row?.type === 'Service' ? tax : '-';
      },
    },
    {
      name: t('vat_amt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.vat) || 0,
    },
    {
      name: t('citizen_vat_exempt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.vat_exemption) || 0,
    },
    {
      name: t('net_amt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.net_amount) || 0,
    },
  ];

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={visibleColumns}
          data={tableData || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
        />
      </Box>

      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[t('code'), t('desc'), t('qty'), t('price'), t('discount')]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PtCashInvoiceAssignedItemTable;
