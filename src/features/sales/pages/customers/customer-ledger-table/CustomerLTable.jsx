import React, { useState } from 'react';
import { t } from 'i18next';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { Box } from '@mui/material';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { fNumber } from 'src/utils/formatNumber';
import moment from 'moment';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';

const CustomerLTable = ({ tableData, loading }) => {
  console.log({ tableData });

  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const voucherName = (row) => {
    var str = '';
    var vInfo = row?.voucher_information;
    if (row?.voucher_type === 'Receipt') {
      if (vInfo?.code) str = `REC - ${vInfo?.code}`;
      else str = `DRFT - ${vInfo?.draft_number}`;
    } else if (row?.voucher_type === 'Invoice') {
      if (vInfo?.performa_number) str = `PRO - ${vInfo?.performa_number}`;
      else if (vInfo?.code) str = `INV - ${vInfo?.code}`;
      else str = `DRFT - ${vInfo?.draft_number}`;
    } else if (row?.voucher_type === 'Journal Entry') {
      if (vInfo?.code) str = `JE - ${vInfo?.code}`;
      else str = `DRFT - ${vInfo?.draft_number}`;
    } else {
      str = '';
    }
    return str;
  };

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      omit: false,
      wrap: true,
      minWidth: '20rem',
      cell: (row) => voucherName(row),
    },
    {
      name: t('Date'),
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell value={row?.posting_date ? moment(row?.posting_date).format('DD-MM-YYYY') : ''} />
      ),
      selector: (row) => (row?.posting_date ? moment(row?.posting_date).format('DD-MM-YYYY') : ''),
    },
    {
      name: t('desc'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.description || ''} />,
      selector: (row) => row?.description || '',
    },
    {
      name: t('Party'),
      sortable: false,
      omit: false,
      wrap: true,
      cell: (row) => row?.party_type_information?.name || '',
      selector: (row) => row?.party_type_information?.name || '',
    },
    {
      name: t('Currency'),
      sortable: false,
      omit: false,
      cell: (row) => '',
      selector: (row) => '',
    },
    {
      name: t('Debit'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.debit) || 0,
    },
    {
      name: t('Credit'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.credit) || 0,
    },
    {
      name: t('Balance'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(Number(row?.debit || 0) - Number(row?.credit || 0)) || 0,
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
      name: '',
      // (
      //   <>
      //     <IconButton
      //       onClick={() => {
      //         setOpen(!open);
      //       }}
      //     >
      //       <SettingsIcon />
      //     </IconButton>
      //   </>
      // ),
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
      <Box
        sx={{
          backgroundColor: 'rgb(244, 246, 248)',
          borderBottom: '1px solid #eee',
        }}
      >
        <StyledDataTable
          columns={visibleColumns}
          data={tableData || []}
          progressPending={loading}
          progressComponent={<LinearIndeterminate />}
          direction="auto"
          responsive
        />
        <DataTableSettingModal
          open={open}
          close={() => setOpen(false)}
          tableColums={tableColums}
          omittedColumns={omittedColumns}
          preDisabled={[t('code'), t('desc'), t('qty'), t('price'), t('discount')]}
          handleCheckboxChange={handleCheckboxChange}
        />
      </Box>
    </>
  );
};

export default CustomerLTable;
