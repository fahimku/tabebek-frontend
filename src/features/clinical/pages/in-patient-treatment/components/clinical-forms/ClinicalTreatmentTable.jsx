import React, { useState } from 'react'
import DataTable from 'react-data-table-component'
import { CustomTableCell } from 'src/components/ui/DataTablePagination'
import { customStyles } from 'src/features/billing-new/invoices/invoice-table'
import ClinicalTreatmentTableAction from './ClinicalTreatmentTableAction'
import { useDispatch } from 'react-redux'
import { viewAppointmentTemplateNote } from 'src/features/clinical/config/ClinicalApi'
import { handleBodyCharts, handleTreatmentNote } from 'src/features/clinical/config/ClinicalSlice'
import { t } from 'i18next';
import { Box } from '@mui/material';

const ClinicalTreatmentTable = ({ data, handleEdit, handleView, singleNoteId, handleRefresh, businessUnitId }) => {

    const tableColumns = [
        {
            name: "Name",
            sortable: false,
             cell: (row) => {
                const iValue = (
                ((row?.practitioner_status !== 'Approved') || (row?.share_status !== 'Approved' && row?.practitioner_status === 'Draft')) ?
                   <Box
                        className={(row?.name || row?.template_information?.name) ? 'styledLink' : ''}
                        onClick={() => {
                        if ((row?.name || row?.template_information?.name)) handleEdit(row);
                        }}
                    >
                        {row?.name || row?.template_information?.name || ''}
                    </Box>
                    :
                    <Box>
                        {row?.name || row?.template_information?.name || ''}
                    </Box>
                );
                return (
                    <CustomTableCell value={iValue} /> 
                );
            },
            selector: (row) => row?.name || row?.template_information?.name || '',
        },
        // {
        //     name: "Date",
        //     sortable: false,
        //     cell: row => <CustomTableCell value={`Appt No. ${row?.appointment_number}, ${row?.appointment_date} ${row?.start_time}`} />,
        //     selector: row => `Appt No. ${row?.appointment_number}, ${row?.appointment_date} ${row?.start_time}`
        // },
        {
            name: t('Template Type'),
            sortable: false,
            selector: (row) => row?.template_type || row?.template_information?.template_type || '',
        },
        {
            name: t('Practitioner Status'),
            sortable: false,
            selector: (row) => row?.practitioner_status,
        },
        {
            name: t('Share Status'),
            sortable: false,
            selector: (row) => row?.share_status,
        },
        {
            name: "Action",
            sortable: false,
            cell: row => <ClinicalTreatmentTableAction singleNoteId={singleNoteId} row={row} handleView={handleView} handleEdit={handleEdit} handleRefresh={handleRefresh} businessUnitId={businessUnitId} />,
            allowOverflow: true,
            button: true
        }
    ]
    return (
        <>
            <DataTable
                columns={tableColumns}
                data={data}
                customStyles={customStyles}
            />
        </>
    )
}

export default ClinicalTreatmentTable