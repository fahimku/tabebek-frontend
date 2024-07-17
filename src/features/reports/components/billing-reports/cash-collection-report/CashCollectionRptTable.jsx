import { Box, IconButton, Tooltip } from '@mui/material';
import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { getDateFormate } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import SettingsIcon from '@mui/icons-material/Settings';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

export const showDoctorString = (row) => {
  var dString = [];
  if (row?.doctor) {
    dString.push(row?.doctor);
  } else if (row?.receipt_invoice?.length > 0) {
    row?.receipt_invoice?.map((i) => {
      dString.push(i?.staff_information?.name);
    });
  } else if (row?.service_order?.length > 0) {
    row?.service_order?.map((i) => {
      dString.push(i?.staff_information?.name);
    });
  } else {
    dString = [];
  }
  return dString?.toString();
};

const formatInvoiceOrServiceOrder = (items, prefix) => {
  return items
    .map((v, i, arr) => {
      const separator = i === 1 || i === arr.length - 1 ? '' : ', ';
      return `${prefix}-${v?.invoice_number || v?.order_number || '-'}${separator}`;
    })
    .join('');
};

const CashCollectionRptTable = ({ tableData, filters, loading }) => {
  const navigate = useNavigate();
  const { paymentMethodCounts } = useSelector((state) => state.ReportsSlice);

  const [newValue, setNewValue] = useState([]);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const staticArr1 = [
    {
      name: 'Patient MRN',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_mrn || '-',
    },
    {
      name: 'Patient Name',
      sortable: false,
      omit: false,
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/patient/update/${row?.patient_id}`);
            }}
          >
            {`${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      selector: (row) => `${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`,
    },
    {
      name: 'Patient ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.iqama_id_no || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'),
    },
    {
      name: 'Section',
      sortable: false,
      omit: false,
      selector: (row) => {
        if (row.section === 'Invoice') {
          return formatInvoiceOrServiceOrder(row?.receipt_invoice, 'INV');
        } else {
          return formatInvoiceOrServiceOrder(row?.service_order, 'SO');
        }
      },
    },
    {
      name: 'Receipt No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.receipt_number || '-',
    },
    {
      name: 'Branch',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.business_unit_name} />,
      selector: (row) => row?.business_unit_name || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={showDoctorString(row)} />,
      selector: (row) => row?.doctor || '-',
    },
    {
      name: 'Receipt Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.receipt_type || '-',
    },
    {
      name: 'Receipt Amount',
      sortable: false,
      omit: false,
      selector: (row) => {
        let amount = 0;
        row?.payment_method.map((v) => {
          amount += v.amount;
        });
        return amount || '-';
      },
    },
  ];

  const staticArr2 = [
    {
      name: 'Create By',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.created_by} />,
      selector: (row) => row?.created_by || '-',
    },
  ];

  useEffect(() => {
    var newArr = [];
    paymentMethodCounts?.map((_, i) => {
      newArr.push({
        name: `Payment Method ${i + 1}`,
        sortable: false,
        omit: false,
        selector: (row) => {
          var modeIndex = row?.payment_method[i];
          return modeIndex?.mode ? modeIndex?.mode : modeIndex?.payment_method || '-';
        },
      });
      newArr.push({
        name: `Amount`,
        sortable: false,
        omit: false,
        selector: (row) => {
          var modeIndex = row?.payment_method[i];
          return modeIndex?.amount || '-';
        },
      });
      newArr.push({
        name: `Payment Ref. No.`,
        sortable: false,
        omit: false,
        selector: (row) => {
          var modeIndex = row?.payment_method[i];
          return modeIndex?.payment_transaction_id || '-';
        },
      });
    });

    setNewValue([
      ...staticArr1,
      ...newArr,
      ...staticArr2,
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

        cell: (row) => <></>,
        allowOverflow: true,
        button: true,
      },
    ]);
  }, [paymentMethodCounts]);

  const handleCheckboxChange = (columnName) => {
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };
  const visibleColumns = newValue.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      {filters}
      <Box pt="1rem">
        <DataTable
          title={''}
          columns={visibleColumns}
          data={tableData}
          pagination
          paginationComponent={CustomTablePagination}
          progressPending={loading}
          progressComponent={<LinearIndeterminate />}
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
      </Box>
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={newValue}
        omittedColumns={omittedColumns}
        preDisabled={['']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default CashCollectionRptTable;
