import { Settings } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import React, { useState } from 'react'
import DataTable from 'react-data-table-component';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import ReminderNewActionTable from './ReminderNewActionTable';
import { t } from 'i18next';

const ReminderNewTable = ({ tableData, body }) => {
    const [open, setOpen] = useState(false);
    const [omittedColumns, setOmittedColumns] = useState([]);
    if (!localStorage.getItem('ClienicalTableColumns')) {
        localStorage.setItem(
            'ClienicalTableColumns',
            JSON.stringify({
                deliveryMethod: false,
                templateType: false,
                templateName: false,
                subject: false,
                reminderMinutes: false
            })
        );
    }
    const tableColumns = [
        {
            name: t('delivery_method'),
            sortable: false,
            omit: false,
            selector: row => row?.delivery_method_id || ""
        },
        {
            name: t('template_type'),
            sortable: false,
            omit: false,
            selector: row => row?.template_type_id || "",

        },
        {
            name: t('template_name'),
            sortable: false,
            omit: false,
            selector: row => row?.template_name || ""
        },
        {
            name: t('subject'),
            sortable: false,
            omit: false,
            selector: row => row?.subject || ""
        },
        {
            name: t('reminder_before_minutes'),
            sortable: false,
            omit: false,
            sortable: false,
            selector: row => row?.remimder_before_minutes || 0
        },
        {
            name: <>
                <IconButton onClick={() => setOpen(true)}>
                    <Settings />
                </IconButton>
            </>,
            cell: row => <ReminderNewActionTable item={row} body={body} />,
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
                preDisabled={["Delivery Method", "Template Type", "Template Name", "Reminder Minutes"]}
                handleCheckboxChange={handleCheckboxChange}
            />
        </>
    )
}

export default ReminderNewTable