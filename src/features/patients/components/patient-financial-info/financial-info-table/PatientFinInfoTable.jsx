import { Box, Grid, IconButton, Typography } from '@mui/material';
import React, { useCallback, useState } from 'react';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { HtmlTooltip, StyledDataTable } from 'src/services/shared/sharedStyle';
import { fNumber } from 'src/utils/formatNumber';
import PatientFinInfoTableAction from './PatientFinInfoTableAction';
import { Info, Print, Settings } from '@mui/icons-material';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import moment from 'moment';
import PatientFinInfoNestedTable from './PatientFinInfoNestedTable';
import { handlePaymentReset } from 'src/features/billing-new/payments/config/BillsPaymentSlice';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

const PatientFinInfoTable = ({ tableData, watch }) => {
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const { patientBalanceForward } = useSelector((state) => state.PatientSlice);
  console.log({ patientBalanceForward });

  const totalDebit =
    tableData?.length > 0
      ? tableData?.reduce((sum, row) => (row.type === 'Debit' ? sum + (row.amount || 0) : sum), 0)
      : 0;
  const totalCredit =
    tableData?.length > 0
      ? tableData?.reduce((sum, row) => (row.type === 'Credit' ? sum + (row.amount || 0) : sum), 0)
      : 0;
  const totalBalance = totalCredit - totalDebit; // Or use your balance calculation logic..

  const FinancialTrnscText = ({ row }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    var str = '';
    if (row?.transaction_type === 'Invoice') {
      str = `Invoice No. ${row?.code} `;
    } else if (row?.transaction_type === 'Receipt') {
      // var valuestr =
      //   row?.invoice_receipt?.length > 0
      //     ? `(${row?.invoice_receipt?.map((i) => `Invoice No. ${i?.code || ''}`).toString()})`
      //     : `(${row?.service_order_receipts?.map((i) => `Service Order No. ${i?.order_number || ''}`).toString()})`;
      str = `Receipt No. ${row?.code}`;
    } else if (row?.transaction_type === 'Pay Receipt') {
      str = `Pay No.  ${row?.code}`;
    } else if (row?.transaction_type === 'Transfer Amount') {
      str = `Balance Transfer to. ${row?.patient_mrn ? row?.patient_mrn + ' - ' : ''}
      ${row?.first_name ? row?.first_name : ''} 
      ${row?.middle_name ? row?.middle_name : ''} 
      ${row?.family_name ? row?.family_name : ''}`;
    } else if (row?.transaction_type === 'Receive Amount') {
      str = `Balance Transfer from. ${row?.patient_mrn ? row?.patient_mrn + ' - ' : ''}
      ${row?.first_name ? row?.first_name : ''} 
      ${row?.middle_name ? row?.middle_name : ''} 
      ${row?.family_name ? row?.family_name : ''}`;
    } else if (row?.transaction_type === 'Debit Opening Balance') {
      str = `${row?.opening_balance_description ? row?.opening_balance_description : ''}`;
    } else if (row?.transaction_type === 'Credit Opening Balance') {
      str = `${row?.opening_balance_description ? row?.opening_balance_description : ''}`;
    } else if (row?.transaction_type === 'Credit Note') {
      str = `Credit Note No. ${row?.code}`;
    } else if (row?.transaction_type === 'Balance Forward') {
      str = 'Balance Forward';
    }

    const navigatesStyle =
      row?.transaction_type === 'Credit Note' ||
      row?.transaction_type === 'Invoice' ||
      row?.transaction_type === 'Receipt';

    const clickNavigate = () => {
      if (navigatesStyle) {
        if (row?.transaction_type === 'Invoice') {
          navigate(`/billing/invoices/view-invoice/${row?.main_id}`, {
            state: {
              isView: true,
            },
          });
        } else if (row?.transaction_type === 'Receipt') {
          dispatch(handlePaymentReset());
          if (row?.receipt_type === 'Receive' && row?.section === 'Service Order') {
            navigate(`/billing/receipts/service-order-payment/${row?.main_id}`, {
              state: {
                isView: true,
                section: row?.section,
                type: row?.receipt_type,
              },
            });
          } else {
            navigate(`/billing/receipts/simple-payment/${row?.main_id}`, {
              state: {
                isView: true,
                type: row?.receipt_type,
                status: 'Approve',
              },
            });
          }
        } else if (row?.transaction_type === 'Credit Note') {
          navigate(`/billing/credit-note/view-credit-note/${row?.id}`, {
            state: {
              isView: true,
            },
          });
        }
      } else {
        return;
      }
    };

    var fullStr = (
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* <span>{row?.transaction_type}</span>
        <br /> */}
        <Box className={navigatesStyle && 'styledLink'} onClick={clickNavigate}>
          {str}
        </Box>
        {row?.transaction_type === 'Invoice' && (
          <IconButton size="small" color="primary">
            <HtmlTooltip
              title={
                <Typography variant="caption" color="textSecondary">
                  {row?.paid_status || 'Draft'}
                </Typography>
              }
            >
              <Info
                fontSize="small"
                sx={{
                  color:
                    row?.paid_status === 'Paid'
                      ? 'rgb(17, 141, 87)'
                      : row?.paid_status === 'Unpaid'
                        ? 'rgb(183, 29, 24)'
                        : row?.paid_status === 'Partially Paid'
                          ? 'rgb(183, 110, 0)'
                          : 'rgb(193, 176, 60)', // Default color for other statuses
                }}
              />
            </HtmlTooltip>
          </IconButton>
        )}
      </Box>
    );
    return <CustomTableCell value={fullStr} />;
  };
  const truncateToSixDecimals = (num) => {
    if (Math.abs(num) < 0.000001) return 0;
    return Math.floor(num * 1000000) / 1000000; // Truncates without rounding
  };

  const getFixedAmountBalance = (num) => {
    if (num === 0) return 0;
    return truncateToSixDecimals(num).toFixed(2); // Ensures display format
  };
  const tableColumns = [
    {
      name: '#',
      sortable: false,
      omit: false,
      maxWidth: '80px',
      selector: (row, index) => (row?.isTotalRow ? '' : `${index + 1}. `),
    },
    {
      name: 'Business Unit',
      sortable: false,
      omit: false,
      cell: (row) =>
        row?.isTotalRow ? '' : <CustomTableCell value={`${row?.business_unit_information?.name || '-'} `} />,
      selector: (row) => (row?.isTotalRow ? '' : row?.business_unit_information?.name || '-'),
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      cell: (row) =>
        row?.isTotalRow ? (
          ''
        ) : (
          <CustomTableCell value={row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-'} />
        ),
      selector: (row) => (row?.isTotalRow ? '' : row?.create_date || '-'),
    },
    {
      name: 'Transaction',
      sortable: false,
      omit: false,
      cell: (row) => (row?.isTotalRow ? <CustomTableCell value={'Total'} /> : <FinancialTrnscText row={row} />),
      selector: (row) => (row?.isTotalRow ? 'Total' : row?.transaction_type || '-'),
    },
    {
      name: 'Debit',
      sortable: false,
      omit: false,
      selector: (row) => {
        if (row.isTotalRow) {
          return (
            <Typography variant="caption" color="red">
              {fNumber(row.debit)}
            </Typography>
          );
        }
        if (row.isBalanceForward) {
          return (
            <Typography variant="caption" color="red">
              {fNumber(row.debit)}
            </Typography>
          );
        }
        const debitTotal = row.type === 'Debit' ? row.amount : 0;
        return (
          <Typography variant="caption" color="red">
            {fNumber(debitTotal)}
          </Typography>
        );
      },
    },
    {
      name: 'Credit',
      sortable: false,
      omit: false,
      selector: (row) => {
        if (row.isTotalRow) {
          return (
            <Typography variant="caption" sx={{ color: '#008000' }}>
              {fNumber(row.credit)}
            </Typography>
          );
        }
        if (row.isBalanceForward) {
          return (
            <Typography variant="caption" sx={{ color: '#008000' }}>
              {fNumber(row.credit)}
            </Typography>
          );
        }
        const creditTotal = row.type === 'Credit' ? row.amount : 0;
        return (
          <Typography variant="caption" sx={{ color: '#008000' }}>
            {fNumber(creditTotal)}
          </Typography>
        );
      },
    },
    {
      name: 'Balance',
      sortable: false,
      omit: false,
      selector: (row) => {
        if (row.isTotalRow) {
          const balanceValue = truncateToSixDecimals(totalBalance);
          return (
            <Typography variant="caption" sx={{ color: balanceValue > 0 ? '#008000' : 'red' }}>
              {balanceValue > 0
                ? `(${Math.abs(getFixedAmountBalance(balanceValue))})`
                : Math.abs(getFixedAmountBalance(balanceValue))}
            </Typography>
          );
        }
        if (row.isBalanceForward) {
          const balanceValue = truncateToSixDecimals(row.balance);
          return (
            <Typography variant="caption" sx={{ color: balanceValue < 0 ? '#008000' : 'red' }}>
              {balanceValue < 0
                ? `(${Math.abs(getFixedAmountBalance(balanceValue))})`
                : getFixedAmountBalance(balanceValue)}
            </Typography>
          );
        }
        const balanceValue = row.balance === '' ? 0 : truncateToSixDecimals(row.balance);
        return (
          <Typography variant="caption" sx={{ color: balanceValue < 0 ? '#008000' : 'red' }}>
            {balanceValue < 0
              ? `(${Math.abs(getFixedAmountBalance(balanceValue))})`
              : getFixedAmountBalance(balanceValue)}
          </Typography>
        );
      },
    },
    {
      name: (
        <IconButton
          onClick={() => {
            setOpen(!open);
          }}
        >
          <Settings />
        </IconButton>
      ),
      button: true,
      allowOverflow: true,
      selector: (row) => <PatientFinInfoTableAction />,
    },
  ];

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));

  // Updated expandable rows configuration
  const ExpandedComponent = useCallback(
    ({ data }) => !data?.isTotalRow && !data?.isBalanceForward && <PatientFinInfoNestedTable selectedItem={data} />,
    []
  );

  const totalsRow = {
    id: 'totals',
    isTotalRow: true,
    business_unit_information: { name: '-' },
    create_date: '-',
    transaction_type: '-',
    debit: totalDebit,
    credit: totalCredit,
    balance: totalBalance,
  };

  const balanceForwardRow = {
    id: 'balance_forward',
    isBalanceForward: true,
    business_unit_information: { name: watch('business_unit_id')?.name || '-' },
    create_date: patientBalanceForward?.create_date || '',
    transaction_type: 'Balance Forward',
    debit: patientBalanceForward?.due_balance,
    credit: patientBalanceForward?.advance_balance,
    balance: patientBalanceForward?.advance_balance - patientBalanceForward?.due_balance,
  };

  let data = [];

  if (!patientBalanceForward && tableData?.length > 0) {
    data = [...(tableData || []), totalsRow];
  } else if (tableData?.length > 0 && patientBalanceForward) {
    data.push(balanceForwardRow);
    data = [...data, ...(tableData || []), totalsRow];
  } else if (patientBalanceForward && tableData?.length === 0) {
    data.push(balanceForwardRow);
  } else {
    data = [];
  }
  console.log({ data });
  return (
    <>
      <Grid item xs={12}>
        <StyledDataTable
          data={data?.length > 0 ? data : []}
          columns={visibleColumns}
          // pagination
          // loading={loading}
          // paginationComponent={DataTablePagination}
          // paginationTotalRows={patientFinantialInfoList?.total_rows}
          // progressComponent={<LinearIndeterminate />}
          direction="auto"
          fixedHeaderScrollHeight="75vh"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          expandableRowDisabled={(row) => row.isTotalRow || row.isBalanceForward}
          expandableRows
          expandableRowsComponent={ExpandedComponent}
          customStyles={customStyles}
        />
        <DataTableSettingModal
          open={open}
          close={() => setOpen(false)}
          tableColums={tableColumns}
          omittedColumns={omittedColumns}
          preDisabled={[]}
          handleCheckboxChange={handleCheckboxChange}
        />
      </Grid>
    </>
  );
};

export default PatientFinInfoTable;
