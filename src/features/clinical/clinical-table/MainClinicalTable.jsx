import { Groups2, KeyboardArrowDown, Settings, StarBorder, StarRate } from '@mui/icons-material'
import { Box, Button, Checkbox, IconButton, Typography } from '@mui/material'
import moment from 'moment'
import React, { useCallback, useState } from 'react'
import DataTable from 'react-data-table-component'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import MuiDialog from 'src/components/form/MuiDialog'
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination'
import MuiModal from 'src/components/ui/MuiModal'
import { ageCalculator, getDateFormate } from 'src/constants/helper'
import { customStyles } from 'src/features/billing-new/invoices/invoice-table'
import { LinearIndeterminate } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable'
import { isInvoiceType } from 'src/features/billing/utils/UpdateCashInvoice'
import { HtmlTooltip } from 'src/services/shared/sharedStyle'
import { fDate, fTimeString } from 'src/utils/formatTime'
import { GetAptClinic, handlePinAppr } from '../config/ClinicalApi'
import { handleClinicalPatientConfirmed, handleClinicalReset } from '../config/ClinicalSlice'
import { ClassPatientConfirmed } from 'src/features/schedules/pages/appointment-classes/config/ApptClassApi'
import { useNavigate } from 'react-router-dom'

const MainClinicalTable = ({ loading, filters, setShow1, tableData, handlePageChange, handlePerRowsChange, rowPerPage, totalRows }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
    const { userData } = useSelector((state) => state.AuthSlice);
    const { filterObj } = useSelector((state) => state.ClinicalSlice);
    const { clinical_section_module } = roleHasPermissionList;

    const [selectedItem, setSelectedItem] = useState(null);
    const [clmn, setClmn] = useState(0);
    const [open, setOpen] = useState(false);

    var isEdit = false;
    var isCancel = false;

    const isShowColumn = (val) => {
        const obj = JSON.parse(localStorage.getItem('ClienicalTableColumns'));
        return obj[val];
    };

    const hideShowTableColumns = (val) => {
        const obj = JSON.parse(localStorage.getItem('ClienicalTableColumns'));
        obj[val] = !obj[val];
        localStorage.setItem('ClienicalTableColumns', JSON.stringify(obj));
        setClmn(clmn + 1);
    };

    const handleClinicalStatus = (event, item) => {
        setSelectedItem(item);
        setShow1(event?.currentTarget);
    };

    const handlePatientConfirm = (newValue, item, index) => {
        dispatch(
            ClassPatientConfirmed({
                appointment_id: item?.appointment_information?.appointment_id,
                patient_confirmed: newValue,
            })
        )
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    dispatch(handleClinicalPatientConfirmed({ check: 'apptConfirm', index, newValue }));
                }
            });
    };
    const body = {
        staff_id: filterObj.staff_id?.id || '',
        start_date: getDateFormate(filterObj.start_date) || '',
        end_date: getDateFormate(filterObj.end_date) || '',
        patient_id: filterObj.search?.id || '',
        appointment_status: filterObj?.appointment_status === 'Total Patients' ? '' : filterObj?.appointment_status || '',
        start_point: 0,
        limit: rowPerPage,
    };




    const handlePinedRow = (item, index) => {
        dispatch(
            handlePinAppr({
                appointment_id: item?.id,
                pin_status: !item?.pin_status,
            })
        )
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    dispatch(GetAptClinic(body));
                }
            });
    };
    if (!localStorage.getItem('ClienicalTableColumns')) {
        localStorage.setItem(
            'ClienicalTableColumns',
            JSON.stringify({
                appointmentPin: false,
                appointmentDate: false,
                appointmentName: false,
                patientGender: false,
                patientAge: false,
                patientAge: false,
                patientServiceType: false,
                patientAppointmentTime: false,
                status: false,
                visitType: false,
            })
        );
    }
    const PatientClinicalName = ({ row }) => {
        const handlePatientClinical = () => {
            if (clinical_section_module?.view && !isCancel && !isEdit) {
                dispatch(handleClinicalReset());
                navigate(`patient-view/${row?.id}/${row?.patient_id}#invest-proced`);
            }
        }
        const name = (
            <Box
                sx={{
                    fontSize: '14px',
                    fontWeight: isEdit ? "" : "600",
                    ":hover": {
                        color: t => isEdit ? "" : t.palette.primary.main,
                        cursor: isEdit ? 'auto' : "pointer"
                    }
                }}
                onClick={handlePatientClinical}
            >
                <Box sx={pStrStyle} >
                    <p>
                        {`${row?.patient_information?.patient_mrn > 0 ? row?.patient_information?.patient_mrn : row?.patient_information?.patient_temp_mrn || ''} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''
                            } ` || ''}
                    </p>
                    {row?.class_relation_id && <Groups2 sx={genderIconStyle} />}
                </Box>
            </Box>
        )

        return <CustomTableCell value={name} />
    }


    const PatientClinicalStatus = ({ row, index }) => {
        const name = (
            <Box sx={pStrStyle} >
                <Button
                    variant="outlined"
                    disabled={isEdit || !userData?.user_settings?.allow_status_change}
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        width: '8rem',
                        height: '27px',
                        fontSize: '11px',
                        textTransform: 'capitalize',
                        color: `${row?.appt_status_information?.colour} !important`,
                        border: `1px solid ${row?.appt_status_information?.colour} !important`,
                        '&:hover': {
                            border: `1px solid ${row?.appt_status_information?.colour} !important`,
                        },

                        '& .MuiButton-endIcon>*:nth-of-type(1)': {
                            fontSize: '11px',
                        },
                    }}
                    onClick={(event) => handleClinicalStatus(event, row)}
                    endIcon={<KeyboardArrowDown />}
                >
                    {row?.appt_status_information?.name}
                </Button>
                <HtmlTooltip
                    title={
                        <Typography variant="caption" color="inherit">
                            {row?.appointment_information?.patient_confirmed
                                ? 'Patient confirmed'
                                : 'Confirm patient'}
                        </Typography>
                    }
                >
                    <Checkbox
                        size="small"
                        disabled={isEdit}
                        checked={row?.appointment_information?.patient_confirmed}
                        onChange={(e) => handlePatientConfirm(e.target.checked, row, index)}
                    />
                </HtmlTooltip>
            </Box>
        )
        return <CustomTableCell value={name} />
    }
    const tableColumns = [
        {
            name: "",
            sortable: false,
            omit: isShowColumn("appointmentPin"),
            maxWidth: "2rem",
            selector: row => (
                <IconButton
                    onClick={() => handlePinedRow(row)}
                    sx={{
                        '.MuiSvgIcon-root': {
                            fontSize: '20px',
                            rotate: '30deg',
                            color: row?.pin_status ? 'green' : '#cfcfcf',
                            '&:hover': {
                                color: 'green',
                            },
                        },
                    }}
                >
                    {row?.pin_status ? <StarRate /> : <StarBorder />}
                </IconButton>
            )
        },
        {
            name: "Date",
            sortable: false,
            omit: isShowColumn("appointmentDate"),
            cell: row => <CustomTableCell value={row?.appointment_date ? moment(row?.appointment_date).format("DD-MM-YYYY") : "-"} />
        },

        {
            name: "Name",
            sortable: false,
            omit: isShowColumn("appointmentName"),
            cell: row => <PatientClinicalName row={row} />,
            selector: row =>
                `${row?.patient_information?.patient_mrn > 0 ? row?.patient_information?.patient_mrn : row?.patient_information?.patient_temp_mrn || ''} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''
                } ` || ''

        },
        {
            name: "Gender",
            sortable: false,
            omit: isShowColumn("patientGender"),
            selector: row => row?.patient_information?.gender || ""
        },
        {
            name: "Age",
            sortable: false,
            omit: isShowColumn("patientAge"),
            selector: row => row?.patient_information?.date_of_birth ? `${ageCalculator(row?.patient_information?.date_of_birth)?.age?.years} y` : ""
        },
        {
            name: "Patient Type",
            sortable: false,
            omit: ("patientAge"),
            selector: row => row?.patient_type ? isInvoiceType(row?.patient_type) : ""
        },
        {
            name: "Service Type",
            sortable: false,
            omit: isShowColumn("patientServiceType"),
            width: "8rem",
            selector: row => row.service_type_information?.name || ""
        },
        {
            name: "Appointment Time",
            sortable: false,
            omit: isShowColumn("patientAppointmentTime"),
            width: "10rem",
            selector: row => row?.appointment_time ? fTimeString(row.appointment_time) : ""
        },
        {
            name: "Duration",
            sortable: false,
            omit: isShowColumn("patientAppointmentDuration"),
            selector: row => row?.duration || ""
        },
        {
            name: "Status",
            sortable: false,
            minWidth: "11rem",
            omit: isShowColumn("status"),
            cell: (row, index) => <PatientClinicalStatus row={row} index={index} />
        },
        {
            name: "Visit Type",
            sortable: false,
            omit: isShowColumn("visitType"),
            selector: row => row?.visit_type || ""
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
            seletor: (row, cell) => row?.visit_type || "",
            allowOverflow: true,
            button: true,
        },


    ]
    return (
        <>
            <DataTable
                title=''
                columns={tableColumns}
                data={tableData}
                pagination
                paginationServer
                paginationTotalRows={totalRows}
                paginationComponent={DataTablePagination}
                progressPending={loading}
                progressComponent={<LinearIndeterminate />}
                onChangeRowsPerPage={handlePerRowsChange}
                onChangePage={handlePageChange}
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
            <MuiDialog
                open={open}
                title="Manage Table Columns"
                close={() => {
                    setOpen(!open);
                }}
                size="xs"
            >
                <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Appointment Pin</Typography>
                    <Checkbox
                        size="small"
                        disabled
                        checked={!isShowColumn('appointmentPin')}
                        onChange={() => {
                            hideShowTableColumns('appointmentPin');
                        }}
                    />
                </Box>
                <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Appointment Date</Typography>
                    <Checkbox
                        disabled
                        checked={!isShowColumn('appointmentDate')}
                        size="small"
                        onChange={() => {
                            hideShowTableColumns('appointmentDate');
                        }}
                    />
                </Box>
                <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Appointment Name</Typography>
                    <Checkbox
                        disabled
                        checked={!isShowColumn('appointmentName')}
                        onChange={() => {
                            hideShowTableColumns('appointmentName');
                        }}
                        size="small"
                    />
                </Box>
                <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Patient Gender</Typography>
                    <Checkbox
                        checked={!isShowColumn('patientGender')}
                        onChange={() => {
                            hideShowTableColumns('patientGender');
                        }}
                        size="small"
                    />
                </Box>
                <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Patient Age</Typography>
                    <Checkbox
                        checked={!isShowColumn('patientAge')}
                        onChange={() => {
                            hideShowTableColumns('patientAge');
                        }}
                        size="small"
                    />
                </Box>

                <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Patient Service Type</Typography>
                    <Checkbox
                        disabled
                        checked={!isShowColumn('patientServiceType')}
                        onChange={() => {
                            hideShowTableColumns('patientServiceType');
                        }}
                        size="small"
                    />
                </Box>
                <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Patient AppointmentTime</Typography>
                    <Checkbox
                        size="small"
                        checked={!isShowColumn('patientAppointmentTime')}
                        onChange={() => {
                            hideShowTableColumns('patientAppointmentTime');
                        }}
                    />
                </Box>
                <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Patient Appointment Duration</Typography>
                    <Checkbox
                        size="small"
                        checked={!isShowColumn('patientAppointmentDuration')}
                        onChange={() => {
                            hideShowTableColumns('patientAppointmentDuration');
                        }}
                    />
                </Box>
                <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Status</Typography>
                    <Checkbox
                        disabled
                        size="small"
                        checked={!isShowColumn('status')}
                        onChange={() => {
                            hideShowTableColumns('status');
                        }}
                    />
                </Box>
                <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
                    <Typography>Visit Type</Typography>
                    <Checkbox
                        size="small"
                        checked={!isShowColumn('visitType')}
                        onChange={() => {
                            hideShowTableColumns('visitType');
                        }}
                    />
                </Box>
            </MuiDialog>

        </>
    )
}

export default MainClinicalTable

const pStrStyle = {
    display: 'flex',
    alignItems: 'center',
};
const genderIconStyle = {
    fontSize: '1rem',
    color: '#6e6e6e !important',
    marginLeft: '5px',
    marginRight: '5px',
};