import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate } from 'src/constants/helper';
import { Box, IconButton, Typography } from '@mui/material';
import { getInvoiceType } from '../../utils/invoicetype';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from '../../invoices/invoice-table';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import PerformaTableAccordion from './PerformaTableAccordion';
import PerformaTableAction from './PerformaTableAction';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import SettingsIcon from '@mui/icons-material/Settings';
import { useSelector } from 'react-redux';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { handleStatus } from '../../service-orders/service-order-table';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { handleCashInvoiceStatus, handleCIAdvance } from '../../invoices/cash-invoice/config/CashInvoiceSlice';

const ProformaInvoiceTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_service_order } = roleHasPermissionList;

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const handlePerformaVat = (row) => {
    var newVat = 0;
    if (getInvoiceType(row?.invoice_type) === 'Credit') {
      newVat =
        row?.credit_invoice_information?.vat_on_credit_receivable -
        row?.credit_invoice_information?.vat_exemption_credit_receivable;
    } else {
      newVat = row?.performa_invoice_information?.vat_on_insurance_receivable;
    }
    return { newVat };
  };

  const handleNavigate = (row) => {
    dispatch(handleCIAdvance());
    dispatch(handleCashInvoiceStatus(false));
    // navigate(`/billing/invoices/update-invoice/${row?.id}`);
    // return;
    if (row?.invoice_status !== 'Draft') {
      var invType = row?.invoice_type;
      navigate(`/billing/invoices/view-invoice/${row?.id}`, {
        state: {
          isView: true,
          section: 'Proforma',
          billType:
            invType === 'Cash'
              ? 'Cash'
              : invType === 'Cash Insurance' || invType === 'Insurance' || invType === 'Insurance Performa'
                ? 'Insurance'
                : invType === 'Cash Credit' || invType === 'Credit'
                  ? 'Credit'
                  : 'Cash',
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
          <Box className="styledLink" onClick={() => handleNavigate(row)}>
            {row?.performa_number ? `PRO - ${row?.performa_number}` : `DRFT - ${row?.draft_number}` || '-'}
          </Box>
        );
      },
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'} />,
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'),
    },
    {
      name: t('patient'),
      sortable: false,
      omit: false,
      cell: (row) => {
        const iValue = (
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                {t('go_to_file')}
              </Typography>
            }
          >
            <Box
              className="styledLink"
              onClick={() => {
                navigate(`/patient/update/${row?.patient_id}`);
              }}
            >
              {`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
                row?.patient_information?.middle_name || ''
              } ${row?.patient_information?.family_name || ''} `}
            </Box>
          </HtmlTooltip>
        );
        return <CustomTableCell value={iValue} />;
      },
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.practitioners?.map((i) => i?.staff_information?.name)?.toString()} />,
      selector: (row) => row?.practitioners?.map((i) => i?.staff_information?.name)?.toString(),
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Approval No.',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.approval?.map((i) => i?.approval_number || '')?.toString() || '-'} />,
      selector: (row) => row?.approval?.map((i) => i?.approval_number || '')?.toString() || '-',
      fixed: true,
    },
    {
      name: 'Company',
      sortable: false,
      omit: false,
      cell: (row) => {
        const insInfo = JSON.parse(
          row?.invoice_information?.insurance_info || row?.invoice_information?.credit_info || null
        );
        return <CustomTableCell value={insInfo?.name || '-'} />;
      },
      selector: (row) => {
        const insInfo = JSON.parse(
          row?.invoice_information?.insurance_info || row?.invoice_information?.credit_info || null
        );
        return insInfo?.name;
      },
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Type',
      sortable: false,
      omit: false,
      selector: (row) => getInvoiceType(row?.invoice_type),
    },
    {
      name: 'Net Amount',
      sortable: false,
      omit: false,
      selector: (row) =>
        getInvoiceType(row?.invoice_type) === 'Credit'
          ? row?.credit_invoice_information?.credit_receivable
          : // : row?.performa_invoice_information?.insurance_receivable, waheed sir said to change
            row?.performa_invoice_information?.net_insurance_receivable,
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'VAT',
      sortable: false,
      omit: false,
      selector: (row) => handlePerformaVat(row)?.newVat || '-',
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      cell: (row) => handleStatus(row?.invoice_status) || '',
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
      cell: (row) => <PerformaTableAction row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = ({ data }) => <PerformaTableAccordion selectedItem={data} />;

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <DataTable
        columns={tableColums}
        data={tableData}
        pagination
        paginationComponent={DataTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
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
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        customStyles={customStyles}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[t('no'), t('date'), t('appt_id'), t('patient'), t('bill_type')]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default ProformaInvoiceTable;
