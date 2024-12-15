import { Box } from '@mui/material';
import React from 'react'
import DataTable from 'react-data-table-component';
import { useDispatch } from 'react-redux';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { ApptCloneStatus, handleApptFormType, handleWelcomeFormEdit } from '../../config/CommunicationsEmailSettingSlice';
import AssesmentFormConfirmationTableAction from './AssesmentFormConfirmationTableAction';

const AssesmentFormConfirmationSettingTable = ({
    tableData,
    filters,
    loading,
    totalRows,
    handlePerRowsChange,
    handlePageChange,
    fetchList,
}) => {
    const dispatch = useDispatch();
    const handleEdit = (row) => {
        dispatch(handleApptFormType('AssesmentForm'));
        dispatch(handleWelcomeFormEdit(row));
    };
    const handleClone = (row) => {
        dispatch(handleApptFormType('AssesmentForm'));
        dispatch(ApptCloneStatus(row));
    };
    const tableColums = [
        {
            name: 'Name',
            sortable: false,
            omit: false,
            selector: (row) => row?.name || '-',
            cell: (row) => (
                <Box className="styledLink" onClick={() => handleEdit(row)}>
                    {row?.name || '-'}
                </Box>
            ),
        },
        {
            name: 'Business Unit',
            sortable: false,
            omit: false,
            selector: (row) => row?.businessUnit || '-',
            cell: (row) => <CustomTableCell value={row?.businessUnit || ''} />,
        },
        {
            name: 'Type',
            sortable: false,
            omit: false,
            selector: (row) => row?.type || '-',
        },
        {
            name: 'Section',
            sortable: false,
            omit: false,
            selector: (row) => row?.user_type || '-',
        },
        {
            name: 'Status',
            sortable: false,
            omit: false,
            selector: (row) => row?.status || '-',
        },

        {
            name: 'Action',
            cell: (row) => (
                <AssesmentFormConfirmationTableAction handleClone={handleClone} size="small" handleEdit={handleEdit} row={row} fetchList={fetchList} />
            ),
            allowOverflow: true,
            button: true,
        },
    ];
    return (
        <>
            <DataTable
                title={filters}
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
    )
}

export default AssesmentFormConfirmationSettingTable