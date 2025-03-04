import React, { useEffect, useState } from 'react'
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CredentialSettingsTableAction from './CredentialSettingsTableAction';
import DataTable from 'react-data-table-component';
import { t } from 'i18next';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { Box } from '@mui/material';
import { handleCredentialPatient } from 'src/features/patients/config/PatientSlice';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { GetDoctorsBUApi } from 'src/features/reports/config/ReportsApi';
import moment from 'moment';

const CredentialSettingsTable = ({ filters, tableData, setShow }) => {
    const dispatch = useDispatch();

    const handleEdit = (row) => {
        setShow(true);
        dispatch(handleCredentialPatient(row))
    }
    const tableColums = [
        {
            name: t('Practitioner'),
            sortable: false,
            omit: false,
            selector: (row) => row?.user_id || '-',
            cell: (row) => {
                return (
                    <Box className="styledLink" onClick={() => handleEdit(row)}>
                        {row.user_information?.name || '-'}
                    </Box>
                );
            },

        },
        {
            name: t('business_unit'),
            sortable: false,
            omit: false,
            selector: (row) => row?.business_unit_information?.name || '-',
        },
        {
            name: t('Created By'),
            sortable: false,
            omit: false,
            selector: (row) => row?.created_information?.name || '-',
        },
        {
            name: t('Expiry Date'),
            sortable: false,
            omit: false,
            selector: (row) => moment(row?.expiry_date).format("DD-MM-YYYY") || '-',
        },

        {
            name: t('action'),
            cell: (row) => (
                <CredentialSettingsTableAction row={row} setShow={setShow} />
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
                paginationServer
                direction='auto'
                responsive
                subHeaderAlign='right'
                subHeaderWrap
                highlightOnHover
                pointerOnHover
                customStyles={customStyles}
            />
        </>
    )
}

export default CredentialSettingsTable