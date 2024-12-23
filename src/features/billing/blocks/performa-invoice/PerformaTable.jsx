import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import { getDateFormate } from 'src/constants/helper';
import { isInvoiceType } from '../../utils/UpdateCashInvoice';
import { LinearIndeterminate, customStyles } from '../invoice-blocks/invoice-table/InvoiceTable';
import CustomTablePagination from '../invoice-blocks/invoice-table/CustomTablePagination';
import { Box, IconButton, Tooltip } from '@mui/material';
import PerformaTableAccordion from './PerformaTableAccordion';
import PerformaTableAction from './PerformaTableAction';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import SettingsIcon from '@mui/icons-material/Settings';
import { useSelector } from 'react-redux';

const PerformaTable = ({ tableData, filters, loading, totalRows, body, fetchList, setRowsPerPage }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_service_order } = roleHasPermissionList;

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  const handlePerformaVat = (row) => {
    var newVat = 0;
    if (isInvoiceType(row?.invoice_type) === 'Credit') {
      newVat =  
        row?.credit_invoice_information?.vat_on_credit_receivable -
        row?.credit_invoice_information?.vat_exemption_credit_receivable;
    } else {
      newVat = row?.performa_invoice_information?.vat_on_insurance_receivable;
    }
    return { newVat };
  };

  const tableColums = [
    {
      name: t('no'),
      sortable: false,
      omit: false, 
      cell: (row) => {
        return (
          <Box
            className="styledLink"
            // onClick={() => handleNavigate(row)}
          >
            {row?.performa_number ? `proforma - ${row?.performa_number}` : `DRFT - ${row?.draft_number}` || '-'}
          </Box>
        );
      },
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'),
    },
    {
      name: 'Performa',
      sortable: false,
      omit: false,
      selector: (row) => row?.performa_number || '-',
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          } `}
        >
          <span>{`${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          } `}</span>
        </Tooltip>
      ),
      fixed: true,
    },
    {
      name: 'Approval No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.approval_number || '-',
      fixed: true,
    },
    {
      name: 'Company',
      sortable: false,
      omit: false,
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
      name: 'Doctor',
      sortable: false,
      omit: false,
      selector: (row) => row?.staff_information?.name,
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'Type',
      sortable: false,
      omit: false,
      selector: (row) => isInvoiceType(row?.invoice_type),
    },
    {
      name: 'Net Amount',
      sortable: false,
      omit: false,
      selector: (row) =>
        isInvoiceType(row?.invoice_type) === 'Credit'
          ? row?.credit_invoice_information?.credit_receivable
          : row?.performa_invoice_information?.insurance_receivable,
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

  const handlePageChange = useCallback((page) => {
    // console.log(page);
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    // console.log(newPerPage, page);
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  }, []);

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
        title={filters}
        columns={visibleColumns}
        data={tableData}
        pagination
        paginationComponent={CustomTablePagination}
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

export default PerformaTable;
