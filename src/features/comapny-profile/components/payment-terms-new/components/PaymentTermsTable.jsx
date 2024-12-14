import { Settings } from '@mui/icons-material'
import { Box, Checkbox, IconButton, Typography } from '@mui/material'
import React, { useState } from 'react'
import DataTable from 'react-data-table-component'
import MuiDialog from 'src/components/form/MuiDialog'
import DataTablePagination from 'src/components/ui/DataTablePagination'
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal'
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate'
import { customStyles } from 'src/features/billing-new/invoices/invoice-table'
import PaymentTermsActionTable from './PaymentTermsActionTable'
import { t } from 'i18next';

const PaymentTermsTable = ({ tableData, body }) => {

    const [open, setOpen] = useState(false);
    const [omittedColumns, setOmittedColumns] = useState([]);




    const tableColumns = [
        {
            name: t("payment_terms"),
            sortable: false,
            omit: false,
            selector: row => row?.payment_term || ""
        },
        {
            name: t("day_after"),
            sortable: false,
            omit: false,
            selector: row => `${row?.day_after}%` || ""
        },
        {
            name: t("discription"),
            sortable: false,
            omit: false,
            selector: row => row?.description || ""
        },
        {
            name: <>
                <IconButton onClick={() => setOpen(true)}>
                    <Settings />
                </IconButton>
            </>,
            cell: row => <PaymentTermsActionTable item={row} body={body} />,
            allowOverflow: true,
            button: true,
        }
    ]
    const handleCheckboxChange = (columnName) => {
        // Toggle the visibility of the column
        setOmittedColumns((prevColumns) =>
            prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
        );
    };

    const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));

    return (
        <>
            <DataTable
                title={" "}
                columns={visibleColumns}
                data={tableData}
                direction='auto'
                fixedHeaderScrollHeight='75vh'
                responsive
                subHeaderAlign='right'
                subHeaderWrap
                highlightOnHover
                pointerOnHover
                // onSelectedRowsChange={handleRowSelected}
                // selectableRows
                customStyles={customStyles}
            />
            <DataTableSettingModal
                open={open}
                close={() => setOpen(false)}
                tableColums={tableColumns}
                omittedColumns={omittedColumns}
                preDisabled={["Payment Terms", "Day After", "Description"]}
                handleCheckboxChange={handleCheckboxChange}
            />
        </>
    )
}

export default PaymentTermsTable