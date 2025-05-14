import React, { useState } from 'react';
import { t } from 'i18next';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { Box, IconButton } from '@mui/material';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { fNumber } from 'src/utils/formatNumber';
import moment from 'moment';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import SettingsIcon from '@mui/icons-material/Settings';

export const voucherName = (row) => {
  var str = '';
  var vInfo = row?.voucher_information;
  if (row?.voucher_type === 'Receipt') {
    if (vInfo?.code) str = `REC - ${vInfo?.code}`;
    else str = `DRFT - ${vInfo?.draft_number || ''}`;
  } else if (row?.voucher_type === 'Payment') {
    if (vInfo?.code) str = `REC - ${vInfo?.code || ''}`;
    else str = `DRFT - ${vInfo?.draft_number || ''}`;
  } else if (row?.voucher_type === 'Invoice') {
    if (vInfo?.performa_number) str = `PRO - ${vInfo?.performa_number || ''}`;
    else if (vInfo?.code) str = `INV - ${vInfo?.code}`;
    else str = `DRFT - ${vInfo?.draft_number || ''}`;
  } else if (row?.voucher_type === 'Journal Entry') {
    if (vInfo?.code) str = `JE - ${vInfo?.code || ''}`;
    else str = `DRFT - ${vInfo?.draft_number}`;
  } else if (row?.voucher_type === 'Inventory Stock Entry') {
    if (vInfo?.code) str = `SE - ${vInfo?.code || ''}`;
    else str = `DRFT - ${vInfo?.draft_number || ''}`;
  } else {
    str = '';
  }
  return str;
};

const CustomerLTable = ({ tableData, loading }) => {
  console.log({ tableData });

  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const tableColums = [
    {
      name: t('Type'),
      sortable: false,
      omit: false,
      wrap: true,
      minWidth: '20rem',
      cell: (row) => (row?.total ? <b>{row?.total}</b> : voucherName(row)),
    },
    {
      name: t('Journal'),
      sortable: false,
      omit: false,
      wrap: true,
      maxWidth: '100px',
      cell: (row) => row?.transaction_id || '',
    },
    {
      name: t('Account'),
      sortable: false,
      omit: false,
      wrap: true,
      cell: (row) => {
        var nameValue = row?.account_code
          ? `${row?.account_code || ''} - ${row?.account_name || ''} (${row?.account_other_name || ''})`
          : '';
        return <CustomTableCell value={nameValue} />;
      },
    },
    {
      name: t('Date'),
      sortable: false,
      omit: false,
      wrap: true,
      maxWidth: '130px',
      cell: (row) => (
        <CustomTableCell value={row?.posting_date ? moment(row?.posting_date).format('DD-MM-YYYY') : ''} />
      ),
      selector: (row) => (row?.posting_date ? moment(row?.posting_date).format('DD-MM-YYYY') : ''),
    },
    // {
    //   name: t('desc'),
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={row?.description || ''} />,
    //   selector: (row) => row?.description || '',
    // },
    {
      name: t('Party'),
      sortable: false,
      omit: false,
      wrap: true,
      maxWidth: '130px',
      cell: (row) => row?.party_type_information?.name || '',
      selector: (row) => row?.party_type_information?.name || '',
    },
    {
      name: t('Currency'),
      sortable: false,
      omit: false,
      wrap: true,
      maxWidth: '130px',
      cell: (row) => '',
      selector: (row) => '',
    },
    {
      name: t('Debit'),
      sortable: false,
      omit: false,
      wrap: true,
      maxWidth: '130px',
      selector: (row) => (row?.total ? <b>{fNumber(row?.debit)}</b> : fNumber(row?.debit) || 0),
    },
    {
      name: t('Credit'),
      sortable: false,
      omit: false,
      wrap: true,
      maxWidth: '130px',
      selector: (row) => (row?.total ? <b>{fNumber(row?.credit)}</b> : fNumber(row?.credit) || 0),
    },
    {
      name: t('Balance'),
      sortable: false,
      omit: false,
      wrap: true,
      maxWidth: '130px',
      selector: (row) => {
        var balance = fNumber(Number(row?.debit || 0) - Number(row?.credit || 0)) || 0;
        return row?.total ? <b>{fNumber(balance)}</b> : balance;
      },
    },
    // {
    //   name: t('Patient'),
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={fPatientName(row?.patient_information)} />,
    //   selector: (row) => fPatientName(row?.patient_information) || '-',
    // },
    // {
    //   name: t('Branch'),
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={row?.business_unit_information?.name} />,
    //   selector: (row) => row?.business_unit_information?.name || '-',
    // },
    // {
    //   name: t('Voucher Type'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.voucher_type || '-',
    // },
    // {
    //   name: t('Voucher No.'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.voucher_id || '-', //ask
    // },
    // {
    //   name: t('Against Voucher Type'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.against_voucher_type || '-',
    // },
    // {
    //   name: t('Against Voucher No.'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.against_voucher_id || '-',
    // },
    // {
    //   name: t('Party Type'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.party_type || '-',
    // },
    // {
    //   name: t('Party'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => '-',
    // },
    // {
    //   name: t('Status'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.status || '-',
    // },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      omit: false,
      allowOverflow: true,
      button: true,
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
      {/* <div style={{ position: 'relative', height: '70vh', display: 'flex', flexDirection: 'column' }}> */}
      <StyledDataTable
        columns={visibleColumns}
        data={tableData || []}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        direction="auto"
        responsive
        dense
        fixedHeaderScrollHeight="70vh"
        fixedHeader
        highlightOnHover
        pointerOnHover
      />
      {/* {tableData?.length > 0 && (
        <StyledDataTable
          columns={visibleColumns}
          data={[tableData[tableData?.length - 1]] || []}
          responsive
          dense
          noHeader
          noTableHead
          customStyles={{
            expanderCell: {
              style: {
                visibility: 'hidden',
              },
            },
          }}
        />
      )} */}

      {/* <div
          style={{
            background: '#f9f9f9',
            borderTop: '1px solid #ccc',
            padding: '5px 16px',
            display: 'flex',
            marginRight: '6px',
          }}
        >
          <div style={{ flex: 0.91 }}>Total</div>
          <div style={{ width: 130, textAlign: 'right', fontWeight: 'bold' }}>{12544}</div>
          <div style={{ width: 130, textAlign: 'right', fontWeight: 'bold' }}>{12544}</div>
          <div style={{ width: 130, textAlign: 'right', fontWeight: 'bold' }}>{12544}</div>
        </div>
      </div> */}
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[t('code'), t('Journal'), t('Account'), t('Debit'), t('Credit'), t('Balance')]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default CustomerLTable;
