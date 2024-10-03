import React, { useCallback, useState } from 'react';
import { useSelector } from 'react-redux';

import { useDispatch } from 'react-redux';
import DataTable from 'react-data-table-component';
import { t } from 'i18next';
import { IconButton, Box } from '@mui/material';
import { getDateFormate } from 'src/constants/helper';
import PaymentsIcon from '@mui/icons-material/Payments';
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
import PatientInvoiceAction from './PatientInvoiceAction';
import StatusChip from 'src/features/billing-new/invoices/invoice-table/StatusChip';
import { useNavigate } from 'react-router-dom';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';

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

const PatientInvoiceTable = ({ tableData, filters, loading, totalRows, handlePageChange, handlePerRowsChange }) => {
  const dispatch = useDispatch();

  const [selectedRows, setSelectedRows] = useState([]);
  const [toggleCleared, setToggleCleared] = useState(false);
  const [status, setStatus] = useState('');
  const [invoiceData, setInvoiceData] = useState(null);
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };
  const navigate = useNavigate();

  const { patientData } = useSelector((s) => s.PatientAuthSlice);

  const tableColumns = [
    {
      name: t('no'),
      sortable: false,
      omit: false,
      selector: (row) => (
        <Box
          className="styledLink"
          onClick={() => {
            navigate(`view-invoice/${row.id}`);
          }}
        >
          {row?.invoice_status !== 'Draft'
            ? `INV-${row?.invoice_number}`
            : `${t('drft')} - ${row?.draft_number}` || '-'}
        </Box>
      ),
    },
    {
      name: t('date'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : ''),
    },

    {
      name: t('practitioner'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.practitioners?.map((i) => i?.staff_information?.name || '')} />,
      selector: (row) => <CustomTableCell value={row?.practitioners?.map((i) => i?.staff_information?.name || '')} />,
    },
    {
      name: t('customer'),
      sortable: false,
      omit: false,
      cell: (row) => (
        <HtmlTooltip placement="left" title={`${insuranceValue(row)?.newValue || ''} `}>
          <span>{`${insuranceValue(row)?.newValue || ''} `}</span>
        </HtmlTooltip>
      ),
      selector: (row) => <CustomTableCell value={`${insuranceValue(row)?.newValue || ''} `} />,
    },
    {
      name: t('bill_type'),
      sortable: false,
      omit: false,
      selector: (row) => checkInvoiceType(row),
    },
    {
      name: t('net_amt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(insuranceValue(row)?.totalNet) || 0,
    },
    {
      name: t('receipt_amt'),
      sortable: false,
      omit: false,
      selector: (row) =>
        fNumber(row?.cash_invoice_information?.receipt_amount + row?.cash_invoice_information?.credit_applied) || 0,
    },
    {
      name: t('due_amt'),
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.invoice_status !== 'Draft'
          ? fNumber(row?.cash_invoice_information?.pending_amount)
          : fNumber(insuranceValue(row)?.totalDue) || 0,
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      cell: (row) => (
        <Box display="flex">
          <Box sx={{ width: '6rem' }}>
            <StatusChip row={row} />
          </Box>
          <Box>
            {row?.credit_note_information?.length > 0 && (
              <HtmlTooltip placement="left" title={t('credit_note_issued')}>
                <IconButton>
                  <PaymentsIcon />
                </IconButton>
              </HtmlTooltip>
            )}
          </Box>
        </Box>
      ),
      selector: (row) => row?.invoice_status,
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
      cell: (row) => <PatientInvoiceAction row={row} />,
      allowOverflow: true,
      button: true,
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
  const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));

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
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColumns}
        omittedColumns={omittedColumns}
        preDisabled={[t('no'), t('date'), t('practitioner')]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PatientInvoiceTable;
