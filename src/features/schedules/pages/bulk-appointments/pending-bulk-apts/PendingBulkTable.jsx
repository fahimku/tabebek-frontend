import React from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { useMemo } from 'react';
import MuiIcon from 'src/components/ui/MuiIcon';
import AddBoxIcon from '@mui/icons-material/AddBox';
import CreateBulkApptModal from './components/CreateBulkAppointments';
import { getDateFormate } from 'src/constants/helper';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { Typography } from '@mui/material';
import { t } from 'i18next';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const disableIcon = (
  <MuiIcon
    statusImage={
      <AddBoxIcon
        sx={{
          fill: (t) => `${t.palette.grey[300]} !important`,
        }}
      />
    }
  />
);

const PendingBulkTable = ({ tableData, filters, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const tableColums = useMemo(
    () => [
      {
        name: 'Invoice No.',
        sortable: true,
        omit: false,
        selector: (row) => row?.invoice_number || '-',
      },
      {
        name: 'Approval No.',
        sortable: true,
        omit: false,
        selector: (row) => row?.approval_information?.approval_number || '-',
      },
      {
        name: 'Date',
        sortable: true,
        omit: false,
        selector: (row) => (row?.invoice_date ? getDateFormate(new Date(row?.invoice_date)) : '-'),
      },
      {
        name: 'Patient',
        sortable: true,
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
        selector: (row) =>
          `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
            row?.patient_information?.family_name || ''
          } `,
        fixed: true,
      },
      {
        name: 'Code',
        sortable: true,
        omit: false,
        selector: (row) => row?.service_code || '-',
        fixed: true,
      },
      {
        name: 'Description',
        sortable: true,
        omit: false,
        selector: (row) => row?.service_description_english || '-',
        fixed: true,
      },
      {
        name: 'No. Of Sessions',
        sortable: true,
        omit: false,
        selector: (row) => row?.no_of_session || '-',
      },
      {
        name: 'qty.',
        sortable: true,
        omit: false,
        selector: (row) => row?.quantity || 0,
      },
      {
        name: 'Credit note qty.',
        sortable: true,
        omit: false,
        selector: (row) => row?.credit_note_qty || 0,
      },
      {
        name: 'Action',
        cell: (row) =>
          Number(row?.quantity || 0) - Number(row?.credit_note_qty || 0) !== 0 ? (
            <CreateBulkApptModal selectedItem={row} />
          ) : (
            disableIcon
          ),
        allowOverflow: true,
        button: true,
      },
    ],
    []
  );

  return (
    <>
      {filters}
      <DataTable
        title={' '}
        columns={tableColums}
        data={tableData}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        defaultSortFieldId={1}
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
    </>
  );
};

export default PendingBulkTable;
