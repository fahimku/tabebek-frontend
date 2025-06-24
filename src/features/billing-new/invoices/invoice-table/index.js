import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate } from 'src/constants/helper';
import StatusChip from './StatusChip';
import CustomTablePagination from './CustomTablePagination';
import { Box, Chip, IconButton, Stack } from '@mui/material';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { handleCIAdvance, handleCashInvoiceStatus } from '../cash-invoice/config/CashInvoiceSlice';
import { useDispatch } from 'react-redux';
import { fNumber } from 'src/utils/formatNumber';
import PaymentsIcon from '@mui/icons-material/Payments';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetMultipleInvoices, MultiInvSubmitToZatca } from '../config/InvoiceApi';
import PrintComponent from 'src/components/ui/PrintComponent';
import MultiInvoiceprint from '../../billing-prints/MultiInvoiceprint';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import InvoiceTableListDropdown from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTableListDropdown';
import { t } from 'i18next';
import InvoiceDetailView from 'src/features/billing/blocks/invoice-blocks/InvoiceDetailView';
import { toast } from 'react-toastify';

export const ZatcaStatus = ({ status, zatca_status }) => {
  var str = zatca_status;
  var color = '';
  var bgColor = '';
  if (status === 'Success') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'Not Reported') {
    color = 'rgb(183 0 0)';
    bgColor = 'rgb(255 101 0 / 16%)';
  } else if (status === 'Warning') {
    color = 'rgb(183, 110, 0)';
    bgColor = 'rgba(255, 171, 0, 0.16)';
  } else if (status === 'Error') {
    color = 'rgb(183, 29, 24)';
    bgColor = 'rgba(255, 86, 48, 0.16)'; //red
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)'; //gray
  }

  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{
        '.MuiChip-root': {
          color: color,
          backgroundColor: bgColor,
          fontWeight: 600,
          borderRadius: '5px',
          height: '25px',
          '.MuiChip-label': {
            paddingLeft: '7px',
            paddingRight: '7px',
          },
        },
      }}
    >
      <Chip label={str} />
    </Stack>
  );
};
export const VerifiedStatus = ({ status, zatca_status }) => {
  var str = zatca_status;
  var color = '';
  var bgColor = '';
  if (status === 'Verified') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'Unverified') {
    color = 'rgb(183, 110, 0)';
    bgColor = 'rgba(255, 171, 0, 0.16)';
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)';
  }

  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{
        '.MuiChip-root': {
          color: color,
          backgroundColor: bgColor,
          fontWeight: 600,
          borderRadius: '5px',
          height: '25px',
          '.MuiChip-label': {
            paddingLeft: '7px',
            paddingRight: '7px',
          },
        },
      }}
    >
      <Chip label={str} />
    </Stack>
  );
};

export const checkInvoiceType = (row) => {
  const type = row?.invoice_type;
  const status = row?.invoice_status;
  switch (type) {
    case 'Cash':
      return 'Cash';
    case 'Insurance':
      return 'Insurance';
    case 'Credit':
      return 'Credit';
    case 'Cash Insurance':
      if (status === 'Draft') return 'Insurance';
      else return 'Cash';
    case 'Cash Credit':
      if (status === 'Draft') return 'Credit';
      else return 'Cash';
    case 'Credit Insurance':
      return 'Insurance';
  }
};

const insuranceValue = (row) => {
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

const InvoiceTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange, fetchList }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { invoices_section } = roleHasPermissionList;

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [invoicePrintData, setInvoicePrintData] = useState(null);
  const [toggledClearRows, setToggleClearRows] = useState(false);

  const handleNavigate = (row) => {
    if (row?.section === 'Credit Note') {
      if (row?.patient_id) {
        if (row?.invoice_status !== 'Draft') {
          navigate(`/billing/credit-note/view-credit-note/${row?.id}`, {
            state: {
              isView: true,
            },
          });
        } else {
          navigate(`/billing/credit-note/update-credit-note/${row?.id}`);
        }
      } else {
        if (row?.invoice_status !== 'Draft') {
          navigate(`/sales/sales-credit-note/view/${row?.id}`, {
            state: {
              isView: true,
            },
          });
        } else {
          navigate(`/sales/sales-credit-note/update/${row?.id}`);
        }
      }
    } else {
      dispatch(handleCIAdvance());
      dispatch(handleCashInvoiceStatus(false));
      // navigate(`/billing/invoices/update-invoice/${row?.id}`);
      // return;
      var move = '';
      if (invoices_section?.view && row?.invoice_status !== 'Draft') {
        var invType = row?.invoice_type;
        navigate(`/billing/invoices/view-invoice/${row?.id}`, {
          state: {
            isView: true,
            billType:
              invType === 'Cash'
                ? 'Cash'
                : invType === 'Cash Insurance' || invType === 'Insurance'
                  ? 'Insurance'
                  : invType === 'Cash Credit' || invType === 'Credit'
                    ? 'Credit'
                    : 'Cash',
          },
        });
      } else if (invoices_section?.edit) {
        // var move =
        //   row?.invoice_type === 'Cash' && row?.appointment_id
        //     ? `/invoice/cash-invoice/${row?.id}`
        //     : row?.invoice_type === 'Insurance'
        //     ? `/performa/update-simple-invoice/${row?.id}`
        //     : row?.invoice_type === 'Credit'
        //     ? `/performa/update-simple-invoice/${row?.id}`
        //     : row?.invoice_type === 'Cash Insurance'
        //     ? `/invoice/update-insurance-invoice/${row?.id}`
        //     : row?.invoice_type === 'Cash Credit'
        //     ? `/invoice/update-credit-invoice/${row?.id}`
        //     : ``;
        navigate(`/billing/invoices/update-invoice/${row?.id}`);
      }
      // if (!row?.appointment_id) {
      //   navigate(`/performa/update-simple-invoice/${row?.id}`, {
      //     state: {
      //       invoiceType: row?.invoice_type === 'Cash' ? 'Patient' : 'Customer',
      //     },
      //   });
      // } else {
      //   if (invoices_section?.view && row?.invoice_status !== 'Draft') {
      //     navigate(`/invoices/view-invoice/${row?.id}`, {
      //       state: {
      //         isView: true,
      //       },
      //     });
      //   } else if (invoices_section?.edit) {
      //     var move =
      //       row?.invoice_type === 'Cash' && row?.appointment_id
      //         ? `/invoice/cash-invoice/${row?.id}`
      //         : row?.invoice_type === 'Insurance'
      //         ? `/performa/update-simple-invoice/${row?.id}`
      //         : row?.invoice_type === 'Credit'
      //         ? `/performa/update-simple-invoice/${row?.id}`
      //         : row?.invoice_type === 'Cash Insurance'
      //         ? `/invoice/update-insurance-invoice/${row?.id}`
      //         : row?.invoice_type === 'Cash Credit'
      //         ? `/invoice/update-credit-invoice/${row?.id}`
      //         : ``;
      //     navigate(move);
      //   }
      // }
    }
  };

  const pName = (row) =>
    `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${
      row?.patient_information?.family_name || ''
    } `;

  const invtitle = (row) => {
    if (row?.invoice_status === 'Draft') {
      if (row?.section === 'Credit Note') {
        return `CN-DRFT - ${row?.draft_number}`;
      } else {
        return `DRFT - ${row?.draft_number}` || '-';
      }
    } else {
      if (row?.section === 'Credit Note') {
        return `CN - ${row?.invoice_number}`;
      } else {
        return `INV - ${row?.invoice_number}` || '-';
      }
    }
  };

  const tableColums = [
    {
      name: t('no'),
      sortable: false,
      omit: false,
      selector: (row) => (
        <Box className="styledLink" onClick={() => handleNavigate(row)}>
          {invtitle(row)}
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
      name: t('patient'),
      sortable: false,
      omit: false,
      cell: (row) => {
        const iValue = (
          <Box
            className={row?.patient_id ? 'styledLink' : ''}
            onClick={() => {
              if (row?.patient_id) navigate(`/patient/update/${row?.patient_id}`);
            }}
          >
            {pName(row)}
          </Box>
        );
        return (
          <HtmlTooltip title={t('go_to_file')}>
            <CustomTableCell value={iValue} />
          </HtmlTooltip>
        );
      },
      selector: (row) => pName(row),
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
      name: t('Payment Amt.'),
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
      name: t('Zatca status'),
      sortable: false,
      omit: false,
      minWidth: '10rem',
      wrap: true,
      cell: (row) => <ZatcaStatus status={row?.zatca_status_info} zatca_status={row?.zatca_information} />,
      selector: (row) => row?.invoice_status,
    },
    {
      name: t('Verified status'),
      sortable: false,
      omit: false,
      minWidth: '10rem',
      wrap: true,
      cell: (row) => (
        <VerifiedStatus
          status={row?.verify_status ? 'Verified' : 'Unverified'}
          zatca_status={row?.verify_status ? 'Verified' : 'Unverified'}
        />
      ),
      selector: (row) => (row?.verify_status ? 'Verified' : 'Unverified'),
    },
    {
      name: t('section'),
      sortable: false,
      omit: false,
      // minWidth: '10rem',
      cell: (row) => row?.section || '',
      selector: (row) => row?.section || '',
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      wrap: true,
      cell: (row) => (
        <Box display="flex" alignItems="center">
          <Box>
            <StatusChip row={row} />
          </Box>
          <Box>
            {row?.invoice_credit_not_informaton?.length > 0 && (
              <HtmlTooltip title={t('credit_note_issued')}>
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
      cell: (row) => <InvoiceTableListDropdown size="small" row={row} fetchList={fetchList} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = ({ data }) => <InvoiceDetailView selectedItem={data} isStatus={false} />;

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const contextActions = React.useMemo(() => {
    const handleMultiSubmitToZatca = () => {
      // console.log({ selectedRows });

      // Step 1: Only take items where section === 'Invoice'
      const invoiceRows = selectedRows?.filter((i) => i?.section === 'Invoice') || [];
      const isNotInv = selectedRows?.filter((i) => i?.section !== 'Invoice') || [];

      if (isNotInv.length > 0) {
        toast.warn('Some selected items are not valid.');
        return;
      }

      if (invoiceRows.length === 0) {
        toast.warn('No valid Invoice items selected.');
        return;
      }

      // Step 2: Check for unapproved invoices (Draft or Cancelled)
      const invalidStatus = invoiceRows.find((i) => i?.invoice_status === 'Draft' || i?.invoice_status === 'Cancelled');
      if (invalidStatus?.id) {
        toast.warn('Please select only Approved invoices.');
        return;
      }

      // Step 3: Check for unverified invoices
      // const hasUnverified = invoiceRows.some((i) => i?.verify_status === false);
      // if (hasUnverified) {
      //   toast.warn('You have unverified item.');
      //   return;
      // }

      // Step 4: Collect pending ZATCA submissions
      const alreadySubmittedInvs = invoiceRows.filter(
        (i) => i?.zatca_status_info === 'Success' || i?.zatca_status_info === 'Warning'
      );
      if (alreadySubmittedInvs?.length > 0) {
        toast.warn('Please select only invoices that have not been submitted.');
        return;
      }

      // Step 4: Collect pending ZATCA submissions
      const pendingInvoices = invoiceRows
        .filter((i) => i?.zatca_status_info !== 'Success' && i?.zatca_status_info !== 'Warning')
        .map((i) => i?.id);

      if (pendingInvoices.length > 0 && pendingInvoices.length <= 10) {
        const body = {
          invoice_allid: pendingInvoices.toString(),
        };
        dispatch(MultiInvSubmitToZatca(body))
          .unwrap()
          .then(({ data }) => {
            fetchList(0, 10);
            setToggleClearRows(!toggledClearRows);
          });
      } else if (pendingInvoices.length > 10) {
        toast.warn('Submit only 10 invoices at a time.');
      } else {
        toast.warn('All Invoices already submitted to ZATCA.');
      }
    };

    const handlePrintAppt = () => {
      dispatch(
        GetMultipleInvoices({
          invoice_ids: selectedRows?.map((i) => i?.id),
        })
      )
        .unwrap()
        .then(({ data }) => {
          setToggleClearRows(!toggledClearRows);
          if (data.success) {
            setInvoicePrintData(data?.data);
          }
        });
    };

    return (
      <>
        <Box sx={{ width: '30rem', display: 'flex', justifyContent: 'flex-end' }}>
          <MuiSubmitBtn
            type="button"
            text={t('Submit to ZATCA')}
            variant="outlined"
            onClick={() => handleMultiSubmitToZatca()}
          />
          <MuiSubmitBtn type="button" text={t('print_all')} variant="outlined" onClick={() => handlePrintAppt()} />
        </Box>
      </>
    );
  }, [tableData, selectedRows, invoicePrintData, setInvoicePrintData]);

  const handleRowSelected = React.useCallback(
    (state) => {
      setSelectedRows(state.selectedRows);
    },
    [selectedRows, invoicePrintData]
  );

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  return (
    <>
      {invoicePrintData?.invoices?.length > 0 && (
        <PrintComponent
          text={'Print Invoice'}
          onPrintOpen={() => setInvoicePrintData(null)}
          child={<MultiInvoiceprint invoice={invoicePrintData} printedBy={userData?.name} />}
        />
      )}
      <DataTable
        title={selectedRows?.length > 0 ? ' ' : ''}
        columns={visibleColumns}
        data={tableData}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        contextActions={contextActions}
        selectableRows
        // selectableRowSelected={isSelectedRows}
        // selectableRowDisabled={isSelectedRows}
        onSelectedRowsChange={handleRowSelected}
        clearSelectedRows={toggledClearRows}
        pointerOnHover
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        customStyles={customStyles}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[t('no'), t('date'), t('patient'), t('bill_type'), t('due_amt')]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default InvoiceTable;

export const customStyles = {
  header: {
    style: {
      display: 'block',
      overflow: 'scroll',
      paddingLeft: '0 !important',
      paddingRight: '0 !important',
      paddingBottom: '10px !important',
    },
  },
  headRow: {
    style: {
      borderTopStyle: 'solid',
      borderTopWidth: '0px',
      borderColor: '#fff',
      backgroundColor: '#F4F6F8',
      color: '#000',
      minHeight: '52px',
      borderRadius: '10px 10px 0 0',
      fontWeight: '600',
      fontSize: '14px',
    },
    denseStyle: {
      minHeight: '32px',
    },
  },
  ctbQuB: {
    borderRadius: '5px',
  },
};
