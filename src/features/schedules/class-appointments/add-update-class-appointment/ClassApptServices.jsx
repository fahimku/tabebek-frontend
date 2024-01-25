import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { useSelector } from 'react-redux';
import i18n from 'src/i18n/i18n';
import { Grid, IconButton } from '@mui/material';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import { fNumber } from 'src/utils/formatNumber';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const ClassApptServices = () => {
  const { classApptObj } = useSelector((state) => state.ClassApptSlice);

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      cell: (row) => row?.code || row?.service_code || '-',
    },
    {
      name: 'Desc.',
      sortable: false,
      minWidth: '20%',
      omit: false,
      grow: 3,
      cell: (row) => (
        <CustomTableCell
          value={
            row[i18n.dir() === 'ltr' ? 'english_description' : 'arabic_description'] ||
            row[i18n.dir() === 'ltr' ? 'service_description_english' : 'service_description_arabic'] ||
            '-'
          }
        />
      ),
      selector: (row) =>
        row[i18n.dir() === 'ltr' ? 'english_description' : 'arabic_description'] ||
        row[i18n.dir() === 'ltr' ? 'service_description_english' : 'service_description_arabic'] ||
        '-',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.price) || 0,
    },
    {
      name: 'Max. Disc.',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.max_discount) || 0,
    },
    {
      name: 'Disc.(%)',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.discount),
    },
    {
      name: 'Disc Amt.',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.discount_amount),
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.net_amount) || 0,
    },
    {
      name: (
        <IconButton onClick={() => setOpen(!open)}>
          <SettingsIcon />
        </IconButton>
      ),
      width: '2.5rem',
      allowOverflow: true,
      button: true,
    },
  ];

  const handleCheckboxChange = (columnName) => {
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <Grid container spacing={2} marginTop>
        <Grid item xs={12}>
          <DataTable
            title=""
            columns={visibleColumns}
            data={classApptObj?.billing_services}
            pagination
            defaultSortFieldId={1}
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
        </Grid>
      </Grid>

      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Code', 'Desc.', 'Qty', 'Price', 'Disc.(%)']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default ClassApptServices;
