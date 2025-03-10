import { Settings } from '@mui/icons-material';
import { Box, IconButton, Tooltip, Typography } from '@mui/material';
import moment from 'moment';
import React, { useState } from 'react'
import DataTable from 'react-data-table-component';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { EmailDisplay } from 'src/components/display-components/EmailDisplay';
import { PhoneDisplay } from 'src/components/display-components/PhoneDisplay';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { GetPatientSettings } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';
import PatientCompleteProfileRange from 'src/features/patients/utils/patients-list-components/patient-files/PatientCompleteProfileRange';
import PatientFilesAction from 'src/features/patients/utils/patients-list-components/patient-files/PatientFilesAction';

const PatientFilesTable = ({ tableData, totalRows, handlePageChange, handlePerRowsChange, fetchList, loading }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [omittedColumns, setOmittedColumns] = useState([
        'Branch',
        'Creditor Company',
        'Registration Date',
        'Referred By',
        'Location',
        'Blood group',
        'Religion',
        'Profession',
        'Language',
        'Marital status',
    ]);
    const PatientName = ({ row }) => {
        const handlePatientNavigate = () => {
            // dispatch(
            //   handlePatientActivityLogs({
            //     value: 'user 123 view this patient.',
            //   })
            // );
            navigate(`update/${row?.id}`);

        };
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
                    handlePatientNavigate();
                }}
            >
                <Tooltip
                    placement="left"
                    title={`${row?.patient_mrn} - ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`}
                >
                    <span>{`${row?.patient_mrn} - ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''
                        }`}</span>
                </Tooltip>
            </Typography>
        );
        return <Box sx={{ display: "flex", width: "100%", alignItems: "center", gap: 1 }}>
            <CustomTableCell value={name} />
            <PatientCompleteProfileRange row={row} />
        </Box>;
    };
    const tableColums = [
        {
            name: 'Full Name',
            sortable: false,
            omit: false,
            minWidth: '20rem',
            cell: (row) => <PatientName row={row} />,
            selector: (row) => {
                `${row?.patient_mrn} - ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`;
            },

        },
        {
            name: 'First Name',
            sortable: false,
            omit: false,
            grow: 1,
            selector: (row) => row?.first_name || '-',
            width: "10rem",
        },
        {
            name: 'Last Name',
            sortable: false,
            omit: false,
            grow: 1,
            selector: (row) => row?.family_name || '-',
            width: "10rem",
        },
        {
            name: 'Iqama / ID',
            sortable: false,
            omit: false,
            grow: 1,
            cell: (row) => <CustomTableCell value={row?.iqama_id_no} />,
            selector: (row) => row?.iqama_id_no || '-',
            width: "10rem"
        },
        {
            name: 'Gender',
            sortable: false,
            omit: false,
            grow: 1,
            selector: (row) => row?.gender || '-',
            width: "9rem"
        },
        {
            name: 'Phone',
            sortable: false,
            omit: false,
            minWidth: '10rem',
            cell: (row) => (
                <CustomTableCell
                    value={<PhoneDisplay phoneNumber={row?.phone} hasPermission={row?.patient_settings?.is_active_access} />}
                />
            ),
            selector: (row) => row?.phone || '-',
            width: "9rem"
        },
        {
            name: 'Email',
            sortable: false,
            omit: false,
            minWidth: '10rem',
            cell: (row) => (
                <CustomTableCell
                    value={<EmailDisplay email={row?.email} hasPermission={row?.patient_settings?.is_active_access} />}
                />
            ),
            selector: (row) => row?.email || '-',
            width: "13rem",
        },
        {
            name: 'Date of birth',
            sortable: false,
            omit: false,
            minWidth: '7rem',
            selector: (row) => row?.date_of_birth || '-',
            width: "13rem"
        },
        {
            name: 'Bill type',
            sortable: false,
            omit: false,
            selector: (row) => row?.bill_type || '-',
        },
        {
            name: 'Branch',
            sortable: false,
            omit: false,
            cell: (row) => <CustomTableCell value={row?.branch} />,
            selector: (row) => row?.branch || '-',
        },
        {
            name: 'Creditor Company',
            sortable: false,
            omit: false,
            minWidth: '9rem',
            selector: (row) => row?.creditor_company || '-',
            width: "12rem",
        },
        {
            name: 'Registration Date',
            sortable: false,
            omit: false,
            minWidth: '9rem',
            selector: (row) => moment(row?.registration_date).format('DD-MM-YYYY') || '-',
            width: "13rem",
        },
        {
            name: 'Referred By',
            sortable: false,
            omit: false,
            minWidth: '7rem',
            selector: (row) => row?.referred_by || '-',
            width: "12rem"
        },
        {
            name: 'Location',
            sortable: false,
            omit: false,
            selector: (row) => row?.location || '-',
            width: "12rem"
        },
        {
            name: 'Blood group',
            sortable: false,
            omit: false,
            minWidth: '7rem',
            selector: (row) => row?.blood_group || '-',
            width: "13rem"
        },
        {
            name: 'Religion',
            sortable: false,
            omit: false,
            selector: (row) => row?.religion || '-',
        },
        {
            name: 'Profession',
            sortable: false,
            omit: false,
            cell: (row) => <CustomTableCell value={row?.profession} />,
            selector: (row) => row?.profession || '-',
            width: "12rem"
        },
        {
            name: 'Language',
            sortable: false,
            omit: false,
            selector: (row) => row?.language || '-',
        },
        {
            name: 'Marital status',
            sortable: false,
            omit: false,
            minWidth: '8rem',
            selector: (row) => row?.marital_Status || '-',
        },
        // {
        //   name: 'Next appointment',
        //   sortable: false,
        //   omit: false,
        //   selector: (row) => row?.date_of_birth,
        // },
        // {
        //   name: 'Last Appointment',
        //   sortable: false,
        //   omit: false,
        //   selector: (row) => row?.date_of_birth,
        // },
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
            sortable: false,
            omit: false,
            cell: (row) => <PatientFilesAction size="small" row={row} fetchList={fetchList} />,
        },
    ];

    const handleCheckboxChange = (columnName) => {
        // Toggle the visibility of the column
        setOmittedColumns((prevColumns) =>
            prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
        );
    };

    const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
    return (
        <>
            <DataTable
                title={""}
                columns={visibleColumns}
                data={tableData}
                pagination
                paginationServer
                paginationTotalRows={totalRows}
                paginationComponent={DataTablePagination}
                progressPending={loading}
                progressComponent={<LinearIndeterminate />}
                onChangeRowsPerPage={handlePerRowsChange}
                onChangePage={handlePageChange}
                //  defaultSortFieldId={1}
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
            <DataTableSettingModal
                open={open}
                close={() => setOpen(false)}
                tableColums={tableColums}
                omittedColumns={omittedColumns}
                preDisabled={['Patient', 'Gender', 'Phone', 'Date of birth']}
                handleCheckboxChange={handleCheckboxChange}
            />
        </>
    )
}

export default PatientFilesTable