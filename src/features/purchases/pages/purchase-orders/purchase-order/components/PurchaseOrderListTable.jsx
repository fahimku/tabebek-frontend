import { Settings } from '@mui/icons-material';
import { Box, IconButton } from '@mui/material';
import React, { useState } from 'react'
import DataTable from 'react-data-table-component'
import { useNavigate } from 'react-router-dom'
import { handlePurchaseOrderStatus } from '..';
import TableAction from './TableAction';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { t } from 'i18next';
import moment from 'moment';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';

const PurchaseOrderListTable = ({ tableData, totalRows, loading, handlePageChange, handlePerRowsChange, fetchList, body }) => {
    const navigate = useNavigate();

    const [open, setOpen] = useState(false);
    const [omittedColumns, setOmittedColumns] = useState([]);
    const tableColumns = [
        {
            name: "#",
            sortable: false,
            omit: false,
            selector: (row, index) => (
                <Box className="styledLink" onClick={() => navigate(row?.status !== "Draft" ? `/buying/purchase-orders-view/${row?.id}` : `/buying/purchase-orders/${row?.id}`)} >
                    {/* {`${row.status !== 'Draft' ? 'PO' : 'DRFT'} - ${row[row.status === 'Draft' ? 'draft_number' : 'code'] ?? '-'}`} */}
                    {row.code ? 'PO - ' + row.code : 'DRFT - ' + row.draft_number }
                </Box>
            )
        },
        {
            name: t('date'),
            sortable: false,
            selector: (row) => row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-',
        },
        {
            name: t('Valid Till'),
            sortable: false,
            selector: (row) => row?.required_by ? moment(row?.required_by).format("DD-MM-YYYY") : '-',
        },
        // {
        //     name: t('Draft Number'),
        //     sortable: false,
        //     selector: (row) => row?.draft_number || '-',
        // },
        {
            name: "Paid Status",
            name: t('Paid Status'),
            sortable: false,
            selector: (row) => handlePurchaseOrderStatus(row?.paid_status) || '-',
        },
        {
            name: t('status'),
            sortable: false,
            selector: (row) => handleStatus(row?.status) || '-',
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
            cell: (row, index) => <TableAction fetchList={fetchList} selectedItem={row} body={body} />,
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
                preDisabled={['#', "Date", "Valid Till", "Status"]}
                handleCheckboxChange={handleCheckboxChange}
            />
        </>
    )
}

export default PurchaseOrderListTable