import { Settings } from '@mui/icons-material';
import { Box, IconButton } from '@mui/material';
import React, { useState } from 'react'
import DataTable from 'react-data-table-component'
import { useNavigate } from 'react-router-dom';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import TableAction from './TableAction';
import { t } from 'i18next';
import moment from 'moment';
import MuiChip from 'src/components/form/MuiChip';

export const handlePurchaseOrderStatus = (status) => {
  var color = '';
  var bgColor = '';
  if (status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)';
  }
  return (
      <>
        {status ? (
          <MuiChip color={color} bgColor={bgColor} label={status === 'Approved' ? t('Approved') : t(status)} />
        ) : (
          ''
        )}
      </>
    );
}


const PurchaseReceiptDataTable = ({ tableData, totalRows, loading, handlePageChange, handlePerRowsChange, fetchList, body }) => {
    const navigate = useNavigate();

    const [open, setOpen] = useState(false);
    const [omittedColumns, setOmittedColumns] = useState([]);
    const tableColumns = [
        {
            name: "#",
            sortable: false,
            omit: false,
            selector: (row, index) => (
                <Box className="styledLink" onClick={() => navigate(row?.status !== "Draft" ? `/buying/purchase-view-receipt/${row?.id}` : `/buying/purchase-receipt/${row?.id}`)} >
                    {`${row.status !== 'Draft' ? 'PR' : 'DRFT'} - ${row[row.status !== 'Draft' ? 'code' : 'draft_number'] ?? '-'}`}
                </Box>
            )
        },
        {
            name: t('date'),
            sortable: false,
            selector: (row) => moment(row?.create_date).format('DD-MM-YYYY') || '-',
        },
        {
            name: t('Draft Number'),
            sortable: false,
            selector: (row) => row?.draft_number || '-',
        },
        {
            name: "Paid Status",
            name: t('Paid Status'),
            sortable: false,
            selector: (row) => handlePurchaseOrderStatus(row?.paid_status) || '-',
        },
        {
            name: t('status'),
            sortable: false,
            selector: (row) => handlePurchaseOrderStatus(row?.status) || '-',
        },

        {
            name: (
                <>
                    <IconButton
                        onClick={() => {
                            setOpen(!open);
                        }}
                    >
                        <Settings />
                    </IconButton>
                </>
            ),
            cell: (row, index) => <TableAction fetchList={fetchList} row={row} body={body} />,
            allowOverflow: true,
            button: true,
        },
    ];
    const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));
    const handleCheckboxChange = (columnName) => {
        // Toggle the visibility of the column
        setOmittedColumns((prevColumns) =>
            prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
        );
    };
  return (
      <>
          <DataTable
              //   title={''}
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
              direction="auto"
              responsive
              subHeaderAlign="right"
              subHeaderWrap
              fixedHeader
              highlightOnHover
              pointerOnHover
              customStyles={customStyles}
          />
          <DataTableSettingModal
              open={open}
              close={() => setOpen(false)}
              tableColums={tableColumns}
              omittedColumns={omittedColumns}
              preDisabled={['#', "Date", "Time", "Draft Number", "Status"]}
              handleCheckboxChange={handleCheckboxChange}
          />
      </>
  )
}

export default PurchaseReceiptDataTable