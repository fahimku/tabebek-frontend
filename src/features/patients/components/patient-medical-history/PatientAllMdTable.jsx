import React from 'react';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
    LinearIndeterminate,
    customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { Tooltip, Typography } from '@mui/material';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useSelector } from 'react-redux';

const PatientAllMdTable = ({ tableData, loading, setIsNew, setSelectedRow }) => {
    const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
    const { clinical_medical_history_module } = roleHasPermissionList
    const TPlan = ({ row }) => {
        const name = (
            <Typography
                component="p"
                sx={{
                    fontSize: '14px',
                    fontWeight: '600',
                    ':hover': {
                        color: (t) => t.palette.primary.main,
                        cursor: 'pointer',
                    },
                }}
                onClick={() => {
                    if (clinical_medical_history_module?.edit) {
                        setSelectedRow(row);
                        setIsNew(true);
                    }
                }}
            >
                <Tooltip placement="left" title={row?.treatment_plan || ''}>
                    <span>{row?.treatment_plan || ''}</span>
                </Tooltip>
            </Typography>
        );
        return <CustomTableCell value={name} />;
    };
    const tableColums = [
        {
            name: 'Treatment Plan',
            sortable: false,
            omit: false,
            cell: (row) => <TPlan row={row} />,
            selector: (row) => row?.treatment_plan || '',
        },
        {
            name: 'Physical Examination',
            sortable: false,
            omit: false,
            cell: (row) => <CustomTableCell value={row?.physical_examination || ''} />,
            selector: (row) => row?.physical_examination || '',
        },
        {
            name: 'Present Illness',
            sortable: false,
            omit: false,
            cell: (row) => <CustomTableCell value={row?.present_illness} />,
            selector: (row) => row?.present_illness || '',
        },
        {
            name: 'Patient History',
            sortable: false,
            omit: false,
            cell: (row) => <CustomTableCell value={row?.patient_history} />,
            selector: (row) => row?.patient_history || '',
        },
        {
            name: 'Speciality',
            sortable: false,
            omit: false,
            selector: (row) => (
                <Tooltip placement="left" title={row?.speciality_information?.name || ''}>
                    <span>{row?.speciality_information?.name || ''}</span>
                </Tooltip>
            ),
        },
        {
            name: 'Created By',
            sortable: false,
            omit: false,
            selector: (row) => (
                <Tooltip placement="left" title={row?.created_by_information?.name || ''}>
                    <span>{row?.created_by_information?.name || ''}</span>
                </Tooltip>
            ),
        },
        // {
        //   name: 'Action',
        //   cell: (row) => <PatientTreatmentNoteAction size="small" row={row} />,
        //   allowOverflow: true,
        // },
    ];

    return (
        <>
            <DataTable
                title=""
                columns={tableColums}
                data={tableData}
                pagination
                progressPending={loading}
                paginationComponent={CustomTablePagination}
                progressComponent={<LinearIndeterminate />}
                //  defaultSortFieldId={1}
                direction="auto"
                fixedHeaderScrollHeight="600px"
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

export default PatientAllMdTable;
