import { Box, IconButton, Tooltip } from '@mui/material';
import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import moment from 'moment';
import { useDispatch } from 'react-redux';
import { getFixedAmount } from 'src/constants/helper';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import { useNavigate } from 'react-router-dom';
import { handleSOReset } from 'src/features/billing-new/service-orders/config/ServiceOrderSlice';

const PatientReferralsRptRptTable = ({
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

  const handleMoveToSO = (row) => {
    dispatch(handleSOReset());
    navigate(`/billing/view-service-order/${row?.service_order_id}`, {
      state: {
        isView: true,
        id: row?.service_order_id,
        status: '',
      },
    });
  };

  const handleMoveToInv = (row) => {
    navigate(`/billing/invoices/view-invoice/${row?.branch_invoice_id}`, {
      state: {
        isView: true,
      },
    });
  };

  const tableColums = [
    {
      name: "Code",
      sortable: false,
      omit: false,
      selector: row => `REF-${row?.code}` || ""
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-'),
    },
    {
      name: 'Patient MRN',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_mrn || '-',
      width: "10rem"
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
            {` ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      selector: (row) => (
        <Tooltip placement="left" title={` ${row?.first_name || ''} ${row?.family_name || ''}`}>
          <span>{` ${row?.first_name || ''} ${row?.family_name || ''}`}</span>
        </Tooltip>
      ),
      width: "12rem"
    },
    {
      name: 'Iqama / ID',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.iqama_id_no || '-'} />,
      selector: (row) => (
        <Tooltip placement="left" title={row?.iqama_id_no}>
          <span>{row?.iqama_id_no}</span>
        </Tooltip>
      ),
      width: "9rem"

    },
    // {
    //   name: 'Gender',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.gender || '-',
    // },
    {
      name: 'Referred By',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.from_staff_name || '-'} />,
      selector: (row) => row?.from_staff_name || '-',
      width: "9rem"
    },
    {
      name: 'Referred To',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.to_staff_name || '-'} />,
      selector: (row) => row?.to_staff_name || '-',
      width: "10rem"
    },
    {
      name: 'SO No.',
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleMoveToSO(row)}>
            {`Order - ${row?.order_number}`}
          </Box>
        );
      },
      selector: (row) => row?.order_number || '-',
    },
    {
      name: 'INV No.',
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleMoveToInv(row)}>
            {`INV - ${row?.invoice_number}`}
          </Box>
        );
      },
      selector: (row) => row?.invoice_number || '-',
    },
    {
      name: 'Net Amount',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.net_amount) || 0,
      width: "9rem"
    },
    {
      name: 'Referral Earning',
      sortable: false,
      omit: false,
      selector: (row) => getFixedAmount(row?.commission) || 0,
      width: "10rem"
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => handleStatus(row?.status) || '',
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
            paginationComponent={CustomTablePagination}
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

export default PatientReferralsRptRptTable;
