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
import { fNumber } from 'src/utils/formatNumber';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { handlePaymentStatus } from 'src/features/billing-new/payments/service-order-payment/SOPaymentHeader';
import { handlePaymentReset } from 'src/features/billing-new/payments/config/BillsPaymentSlice';
import PatientServicesOrderAction from './PatientServicesOrderAction';
import { useNavigate } from 'react-router-dom';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import moment from 'moment';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';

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

const PatientServiceOrderTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePageChange,
  handlePerRowsChange,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [selectedRows, setSelectedRows] = useState([]);
  const [toggleCleared, setToggleCleared] = useState(false);
  const [status, setStatus] = useState('');
  const [invoiceData, setInvoiceData] = useState(null);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const handleNavigate = (row) => {
    dispatch(handleServiceOrderStatus(false));
    if (billing_service_order?.edit && row?.status === 'Draft') {
      navigate(`/billing/update-service-order/${row?.id}`, {
        state: {
          isView: false,
          status: row?.status,
          billType: row?.bill_type,
        },
      });
    }
    if (billing_service_order?.view && row?.status !== 'Draft') {
      navigate(`/billing/view-service-order/${row?.id}`, {
        state: {
          isView: true,
          status: row?.status,
        },
      });
    }
  };

  const tableColums = [
    {
      name: t('no'),
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          // <Box className="styledLink" onClick={() => handleNavigate(row)}>
          <Box className="styledLink">
            {row?.order_number ? `Order - ${row?.order_number}` : `DRFT - ${row?.draft_number}` || '-'}
          </Box>
        );
      },
    },
    {
      name: t('date'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-'),
      // selector: (row) => Changed by bagicha sir
      //   row?.appt_class_information?.appointment_date
      //     ? getDateFormate(new Date(row?.appt_class_information?.appointment_date))
      //     : '-',
    },
    {
      name: t('appt_id'),
      sortable: false,
      omit: false,
      cell: (row) => row?.appt_class_information?.appointment_id || '-',
      selector: (row) => row?.appt_class_information?.appointment_id,
    },
    {
      name: t('qty'),
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
    },
    {
      name: t('practitioner'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`${row?.practitioners?.map((i) => i?.name)?.toString() || ''} `} />,
    },
    {
      name: t('bill_type'),
      sortable: false,
      omit: false,
      cell: (row) => row?.bill_type,
      selector: (row) => row?.bill_type,
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: t('order_type'),
      sortable: false,
      omit: false,
      cell: (row) => (row?.so_section ? row?.so_section : 'Single'),
      selector: (row) => (row?.so_section ? row?.so_section : 'Single'),
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      cell: (row) => handleStatus(row?.status) || '',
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
      cell: (row) => <PatientServicesOrderAction row={row} />,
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
        <PrintComponent text={t('print_appointment')} onPrintOpen={() => setInvoiceData(null)} child={<></>} />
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

export default PatientServiceOrderTable;
