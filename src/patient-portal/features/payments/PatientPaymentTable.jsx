import React, { useCallback, useState } from 'react';
import { useSelector } from 'react-redux';

import { useDispatch } from 'react-redux';
import DataTable from 'react-data-table-component';
import { t } from 'i18next';
import { IconButton, Box, Tooltip } from '@mui/material';
import { getDateFormate } from 'src/constants/helper';
import SettingsIcon from '@mui/icons-material/Settings';

import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

import PrintComponent from 'src/components/ui/PrintComponent';

import PatientMultiApptPrint from './print-apt/PatientMultiApptPrint';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { fNumber } from 'src/utils/formatNumber';
import { checkInvoiceType } from 'src/features/billing-new/invoices/invoice-table';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import PatientInvoiceAction from './PatientPaymentAction';
import StatusChip from 'src/features/billing-new/invoices/invoice-table/StatusChip';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { handlePaymentStatus } from 'src/features/billing-new/payments/service-order-payment/SOPaymentHeader';
import { handlePaymentReset } from 'src/features/billing-new/payments/config/BillsPaymentSlice';

export const insuranceValue = (row) => {
  var newValue = '';
  var totalNet = 0;
  var totalDue = 0;

  switch (row?.invoice_type) {
    case 'Insurance':
      newValue = row?.insurance_company_information?.name;
      totalNet = row?.performa_invoice_information?.net_insurance_receivable;
      totalDue = row?.performa_invoice_information?.net_insurance_receivable;
      break;
    case 'Credit':
      newValue = row?.credit_company_information?.name;
      totalNet = row?.credit_invoice_information?.net_credit_receivable;
      totalDue = row?.credit_invoice_information?.net_credit_receivable;
      break;
    case 'Cash Credit':
      newValue = row?.credit_company_information?.name;
      totalNet =
        row?.invoice_status === 'Draft'
          ? row?.cash_invoice_information?.net_amount + row?.credit_invoice_information?.net_credit_receivable
          : row?.cash_invoice_information?.net_amount;
      totalDue =
        row?.invoice_status === 'Draft'
          ? row?.cash_invoice_information?.pending_amount + row?.credit_invoice_information?.net_credit_receivable
          : row?.cash_invoice_information?.pending_amount;
      break;
    case 'Cash Insurance':
      newValue = row?.insurance_company_information?.name;
      totalNet =
        row?.invoice_status === 'Draft'
          ? row?.cash_invoice_information?.net_amount + row?.performa_invoice_information?.net_insurance_receivable
          : row?.cash_invoice_information?.net_amount;
      totalDue =
        row?.invoice_status === 'Draft'
          ? row?.cash_invoice_information?.pending_amount + row?.performa_invoice_information?.net_insurance_receivable
          : row?.cash_invoice_information?.pending_amount;
      break;
    case 'Credit Insurance':
      newValue = row?.insurance_company_information?.name;
      totalNet =
        row?.invoice_status === 'Draft'
          ? row?.performa_invoice_information?.net_insurance_receivable +
            row?.credit_invoice_information?.net_credit_receivable
          : row?.performa_invoice_information?.net_insurance_receivable;
      totalDue =
        row?.invoice_status === 'Draft'
          ? row?.performa_invoice_information?.net_insurance_receivable +
            row?.credit_invoice_information?.net_credit_receivable
          : row?.performa_invoice_information?.net_insurance_receivable;
      break;
    default:
      newValue = row?.coinsurance_by_information?.id ? row?.coinsurance_by_information?.name : 'Cash';
      totalNet = row?.cash_invoice_information?.net_amount;
      totalDue = row?.cash_invoice_information?.pending_amount;
  }
  return { newValue, totalNet, totalDue };
};

const PatientPaymentTable = ({ tableData, filters, loading, totalRows, handlePageChange, handlePerRowsChange }) => {
  const dispatch = useDispatch();

  const [selectedRows, setSelectedRows] = useState([]);
  const [toggleCleared, setToggleCleared] = useState(false);
  const [status, setStatus] = useState('');
  const [invoiceData, setInvoiceData] = useState(null);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const { patientData } = useSelector((s) => s.PatientAuthSlice);

  const handleNavigate = (row) => {
    return;
    dispatch(handlePaymentReset());
    if (row?.receipt_status === 'Draft') {
      if (row?.type === 'Receive' && row?.section === 'Service Order') {
        navigate(`service-order-payment/${row?.id}`, {
          state: {
            section: row?.section,
            type: row?.type,
          },
        });
      } else {
        navigate(`simple-payment/${row?.id}`, {
          state: {
            type: row?.type,
            status: 'Draft',
            section: row?.section,
          },
        });
      }
    } else {
      if (row?.type === 'Receive' && row?.section === 'Service Order') {
        navigate(`service-order-payment/${row?.id}`, {
          state: {
            isView: true,
            section: row?.section,
            type: row?.type,
          },
        });
      } else {
        navigate(`simple-payment/${row?.id}`, {
          state: {
            isView: true,
            type: row?.type,
            status: 'Approve',
          },
        });
      }
    }
  };

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Tooltip
            placement="left"
            enterDelay={500}
            leaveDelay={200}
            title={
              row?.receipt_status === 'Approved' || row?.receipt_status === 'Cancelled'
                ? `REC - ${row?.receipt_number || ''}`
                : `DRFT - ${row?.draft_number || ''}` || '-'
            }
            //You don't have permission
          >
            <Box className="styledLink" onClick={() => handleNavigate(row)}>
              {row?.receipt_status === 'Approved' || row?.receipt_status === 'Cancelled'
                ? `REC - ${row?.receipt_number || ''}`
                : `DRFT - ${row?.draft_number || ''}` || '-'}
            </Box>
          </Tooltip>
        );
      },
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      width: '10%',
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : ''),
    },
    {
      name: 'Customer',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={row?.customer_information?.name || ''}>
          <span>{row?.customer_information?.name}</span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Advance Amt.',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.advance_amount),
      fixed: true,
    },
    {
      name: 'Receipt Amt.',
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.receipt_amount),
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Payment Method',
      sortable: false,
      omit: false,
      selector: (row) => row?.payment_method_information?.map((i) => i?.mode)?.toString() || '-',
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Reference No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.payment_method_information?.map((i) => i?.payment_transaction_id)?.toString() || '-',
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Payment Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.type || '-',
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => handlePaymentStatus(row?.receipt_status) || '',
      style: {
        minWidth: '0 !important',
      },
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
      sortable: false,
      omit: false,
      // cell: (row) => <ReceiptTableAction row={row} fetchList={fetchList} />,
      style: {
        minWidth: '0 !important',
      },
    },
  ];

  const contextActions = React.useMemo(() => {
    const handlePrintAppt = () => {
      setToggleCleared(!toggleCleared);
      // dispatch(
      //   PrintMultiAppointment({
      //     staff_id: patientAptFilters?.staff_id?.id || '',
      //     start_date: patientAptFilters?.start_date ? moment(patientAptFilters?.start_date).format('DD-MM-YYYY') : '',
      //     sub_speciality_id:
      //       (patientAptFilters?.speciality_id &&
      //         patientAptFilters?.speciality_id?.sub_specialities &&
      //         patientAptFilters?.speciality_id?.sub_specialities.length > 0 &&
      //         patientAptFilters?.speciality_id?.sub_specialities[0]?.id && [
      //           patientAptFilters?.speciality_id?.sub_specialities[0]?.id,
      //         ]) ||
      //       '',
      //     end_date: patientAptFilters?.end_date ? moment(patientAptFilters?.end_date).format('DD-MM-YYYY') : '',
      //     patient_id: patientData?.id || '',
      //     appointment_status: patientAptFilters?.appointment_status || '',
      //     appointment_id: (selectedRows && selectedRows?.length > 0 && selectedRows.map(({ id }) => id)) || [],
      //     business_unit_id: patientAptFilters?.business_unit_id?.id || '',
      //   })
      // )
      //   .unwrap()
      //   .then(({ data }) => {
      //     if (data.success) {
      //       setInvoiceData(data?.data);
      //     }
      //   });
    };

    return (
      <>
        <MuiSubmitBtn type="button" text="Print All" variant="outlined" onClick={() => handlePrintAppt()}>
          {t('print_all')}
        </MuiSubmitBtn>
      </>
    );
  }, [status, tableData, selectedRows, setInvoiceData, invoiceData]);

  const handleRowSelected = useCallback((state) => {
    setSelectedRows(state.selectedRows);
  }, []);

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      {invoiceData && (
        <PrintComponent
          text={t('print_appointment')}
          onPrintOpen={() => setInvoiceData(null)}
          child={
            <PatientMultiApptPrint
              invoice={{
                ...invoiceData,
                created_by: `${patientData.first_name || ''} ${patientData.middle_name || ''} ${patientData.family_name || ''}`,
              }}
            />
          }
        />
      )}
      {filters}
      <DataTable
        title={' '}
        columns={visibleColumns}
        data={tableData}
        pagination
        progressPending={loading}
        paginationComponent={CustomTablePagination}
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
        onSelectedRowsChange={handleRowSelected}
        selectableRows
        customStyles={customStyles}
        contextActions={contextActions}
        clearSelectedRows={toggleCleared}
      />
      {open && (
        <DataTableSettingModal
          open={open}
          close={() => setOpen(false)}
          tableColums={tableColums}
          omittedColumns={omittedColumns}
          preDisabled={['No.', 'Date', 'Patient', 'Bill Type', 'Due Amount']}
          handleCheckboxChange={handleCheckboxChange}
        />
      )}
    </>
  );
};

export default PatientPaymentTable;
