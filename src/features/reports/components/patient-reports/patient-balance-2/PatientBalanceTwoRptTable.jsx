import { Box, IconButton, Tooltip } from '@mui/material';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import moment from 'moment';
import { useDispatch } from 'react-redux';
import { getFixedAmount } from 'src/constants/helper';
import { useNavigate } from 'react-router-dom';
import { t } from 'i18next';

const PatientBalanceTwoRptTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [isGreen, setIsGreen] = useState(undefined);

  // var pBalance = <>0</>;
  // let openingBalance = 0;
  const calculateBalance = (advance, due, isOpeningGreen) => {
    if (advance > due) {
      const value = advance - due;
      return { value, color: 'green', formatted: `(${value})` };
    } else {
      const value = due - advance;
      return { value, color: 'red', formatted: `${value}` };
    }
  };
  const PBalance = ({ row }) => {
    // Calculate opening balance
    const opening = calculateBalance(
      row?.patient_opening_balance?.advance_balance,
      row?.patient_opening_balance?.due_balance,
      true
    );

    // Calculate current balance
    const current = calculateBalance(
      row?.patient_balance?.advance_balance,
      row?.patient_balance?.due_balance,
      false
    );

    let finalBalance;

    if (opening.color === 'green') {
      if (current.color === 'green') {
        finalBalance = {
          value: opening.value + current.value,
          color: 'green',
        };
      } else {
        if (current.value > opening.value) {
          finalBalance = {
            value: current.value - opening.value,
            color: 'red',
          };
        } else {
          finalBalance = {
            value: opening.value - current.value,
            color: 'green',
          };
        }
      }
    } else {
      if (current.color === 'red') {
        finalBalance = {
          value: opening.value + current.value,
          color: 'red',
        };
      } else {
        if (current.value > opening.value) {
          finalBalance = {
            value: current.value - opening.value,
            color: 'green',
          };
        } else {
          finalBalance = {
            value: opening.value - current.value,
            color: 'red',
          };
        }
      }
    }
    return (
      <Box sx={{ color: finalBalance.color }}>
        {finalBalance.color === 'green'
          ? `(${finalBalance.value})`
          : finalBalance.value}
      </Box>
    );
  };

  const getFixedAmountThreeDigit = (value) => {
    let num = value?.toString();
    if (num?.indexOf('.') !== -1) {
      num = num?.slice(0, num.indexOf('.') + 4);
    }
    return num ? Number(num) : 0;
  };

  const tableColums = [
    {
      name: t('patient_mrn'),
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_mrn || '-',
    },
    {
      name: t('patient_name'),
      sortable: false,
      omit: false,
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/patient/update/${row?.id}`);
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
      selector: (row) =>
        `${row?.first_name || ''} ${row?.middle_name || ''} ${row?.patient_information?.family_name || ''} `,
    },
    {
      name: t('id_iqama_no'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.iqama_id_no || '-'} />,
      selector: (row) => (
        <Tooltip placement="left" title={row?.iqama_id_no}>
          <span>{row?.iqama_id_no}</span>
        </Tooltip>
      ),
    },
    {
      name: t('phone_number'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.phone || '-'} />,
      selector: (row) => row?.phone || '-',
    },
    {
      name: t('id_type'),
      sortable: false,
      omit: false,
      selector: (row) => row?.id_type || '-',
    },
    {
      name: t('gender'),
      sortable: false,
      omit: false,
      selector: (row) => row?.gender || '-',
    },
    {
      name: t('date_of_birth'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.date_of_birth ? moment(row?.date_of_birth).format('DD-MM-YYYY') : '-'),
    },
    {
      name: t('bill_type'),
      sortable: false,
      omit: false,
      selector: (row) => row.bill_type || '-',
    },
    {
      name: t('nationality'),
      sortable: false,
      omit: false,
      selector: (row) => row?.name || '-',
    },
    {
      name: t("Opening Balance [Till Date]"),
      sortable: false,
      omit: false,
      selector: row => {
        const balance = calculateBalance(
          row?.patient_opening_balance?.advance_balance,
          row?.patient_opening_balance?.due_balance,
          true
        );

        return (
          <Box sx={{ color: balance.color }}>
            {balance.formatted}
          </Box>
        );
      },
      width: "16rem"
    },
    {
      name: t('debit'),
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmountThreeDigit(row?.patient_balance?.due_balance) || 0,
    },
    {
      name: t('Credit'),
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmountThreeDigit(row?.patient_balance?.advance_balance) || 0,
    },
    {
      name: t('patient_balance'),
      sortable: false,
      omit: false,
      selector: (row) => <PBalance row={row} />,
    },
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
      cell: () => <></>,
      maxWidth: '0',
    },
  ];

  const visibleColumns = tableColums.filter((column) => {
    return !omittedColumns?.includes(column?.name);
  });

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  return (
    <>
      <Box>
        {filters}
        <Box sx={{ pt: 4 }}>
          <DataTable
            columns={visibleColumns}
            data={tableData}
            pagination
            paginationComponent={DataTablePagination}
            progressPending={loading}
            progressComponent={<LinearIndeterminate />}
            paginationServer
            paginationTotalRows={totalRows}
            onChangeRowsPerPage={handlePerRowsChange}
            onChangePage={handlePageChange}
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
      </Box>
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Patient mrn', 'Patient Name']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PatientBalanceTwoRptTable;
