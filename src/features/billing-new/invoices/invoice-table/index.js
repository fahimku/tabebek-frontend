import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate } from 'src/constants/helper';
import StatusChip from './StatusChip';
import CustomTablePagination from './CustomTablePagination';
import { Box, IconButton, LinearProgress, Tooltip } from '@mui/material';
import InvoiceDetailView from 'src/features/billing/blocks/invoice-blocks/InvoiceDetailView';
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
import { GetMultipleInvoices } from '../config/InvoiceApi';
import PrintComponent from 'src/components/ui/PrintComponent';
import MultiInvoiceprint from '../../billing-prints/MultiInvoiceprint';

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
    dispatch(handleCIAdvance());
    dispatch(handleCashInvoiceStatus(false));
    var move = '';
    if (invoices_section?.view && row?.invoice_status !== 'Draft') {
      navigate(`/billing/invoice/view-invoice/${row?.id}`, {
        state: {
          isView: true,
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
      navigate(`/billing/invoice/cash-invoice/${row?.id}`);
    }
    // if (!row?.appointment_id) {
    //   navigate(`/performa/update-simple-invoice/${row?.id}`, {
    //     state: {
    //       invoiceType: row?.invoice_type === 'Cash' ? 'Patient' : 'Customer',
    //     },
    //   });
    // } else {
    //   if (invoices_section?.view && row?.invoice_status !== 'Draft') {
    //     navigate(`/invoice/view-invoice/${row?.id}`, {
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
  };

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) => (
        <Box className="styledLink" onClick={() => handleNavigate(row)}>
          {row?.invoice_status !== 'Draft' ? `INV-${row?.invoice_number}` : `DRFT-${row?.draft_number}` || '-'}
        </Box>
      ),
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      width: '10%',
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : ''),
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      grow: 3,
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/patient/update/${row?.patient_id}`);
            }}
          >
            {`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${
              row?.patient_information?.family_name || ''
            } `}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          } `}
        >
          <span>{`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          } `}</span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={`${row?.staff_information?.name || ''} `}>
          <span>{`${row?.staff_information?.name || '-'} `}</span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Customer',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip placement="left" title={`${insuranceValue(row)?.newValue || ''} `}>
          <span>{`${insuranceValue(row)?.newValue || ''} `}</span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Bill Type',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) => checkInvoiceType(row),
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) => fNumber(insuranceValue(row)?.totalNet) || 0,
    },
    {
      name: 'Receipt Amt',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) =>
        fNumber(row?.cash_invoice_information?.receipt_amount + row?.cash_invoice_information?.credit_applied) || 0,
    },
    {
      name: 'Due Amt.',
      sortable: false,
      omit: false,
      width: '7%',
      selector: (row) =>
        row?.invoice_status !== 'Draft'
          ? fNumber(row?.cash_invoice_information?.pending_amount)
          : fNumber(insuranceValue(row)?.totalDue) || 0,
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => (
        <Box display="flex">
          <Box sx={{ width: '6rem' }}>
            <StatusChip row={row} />
          </Box>
          <Box>
            {row?.credit_note_information?.length > 0 && (
              <Tooltip placement="left" title="Credit note issued">
                <IconButton>
                  <PaymentsIcon />
                </IconButton>
              </Tooltip>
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
      //   cell: (row) => <InvoiceTableAction size="small" row={row} fetchList={fetchList} />,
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
          <MuiSubmitBtn type="button" text="Print All" variant="outlined" onClick={() => handlePrintAppt()}>
            Print All
          </MuiSubmitBtn>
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
      {invoicePrintData && (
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
        preDisabled={['No.', 'Date', 'Patient', 'Bill Type', 'Due Amount']}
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
