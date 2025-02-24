import { Box, Tooltip } from '@mui/material'
import moment from 'moment'
import React from 'react'
import DataTable from 'react-data-table-component'
import { useNavigate } from 'react-router-dom'
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination'
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate'
import { customStyles } from 'src/features/billing-new/invoices/invoice-table'

const ReceiptPaymentListTable = ({ tableData, totalRows, handlePageChange, handlePerRowsChange, loading }) => {
    const navigate = useNavigate();
    const tableColumns = [
        {
            name: "Date",
            sortable: false,
            omit: false,
            selector: row => moment(row?.create_date).format("DD-MM-YYYY"),
            width: "9rem"
        },
        {
            name: "Receipt No.",
            sortable: false,
            omit: false,
            cell: (row) => {
                const iValue = (
                    <Box
                        className="styledLink"
                        onClick={() => {
                            navigate(`/billing/receipts/service-order-payment/${row?.id}`);
                        }}
                    >
                        {row?.receipt_type === "Receive" ? `REC - ${row?.receipt_number}` : `Pay - ${row?.receipt_number}`}
                    </Box>
                );
                return (
                    <CustomTableCell value={iValue} />
                );
            },
            selector: row => row?.receipt_type === "Receive" ? `REC - ${row?.receipt_number}` : `Pay - ${row?.receipt_number}`,
            width: "10rem"
        },
        {
            name: "Patient MRN",
            sortable: false,
            omit: false,
            selector: row => row?.patient_information?.patient_mrn || "",
            width: "11rem"
        },
        {
            name: "Patient Name",
            sortable: false,
            omit: false,
            cell: (row) => {
                const iValue = (
                    <Box
                        className="styledLink"
                        onClick={() => {
                            navigate(`/patient/update/${row?.patient_information?.patient_id}`);
                        }}
                    >
                        {`${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''} `}
                    </Box>
                );
                return (
                    <Tooltip title="Go to file">
                        <CustomTableCell value={iValue} />
                    </Tooltip>
                );
            },
            selector: (row) =>
                `${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''} `,
            width: "15rem"
        },
        {
            name: "Patient ID",
            sortable: false,
            omit: false,
            selector: row => row?.patient_information?.iqama_id_no || "",
            width: "10rem"
        },
        {
            name: "Nationality",
            sortable: false,
            omit: false,
            selector: row => row?.patient_information?.country_name || "",
            width: "13rem"
        },
        {
            name: "Branch",
            sortable: false,
            omit: false,
            selector: row => row?.business_unit_name || "",
            width: "12rem"
        },
        {
            name: "Practioner",
            sortable: false,
            omit: false,
            selector: row => row?.practitioner_information[0]?.name || "",
            width: "12rem"
        },
        {
            name: "Bill Type",
            sortable: false,
            omit: false,
            selector: row => row?.bill_type || "",
            width: "10rem"
        },
        {
            name: "Customer",
            sortable: false,
            omit: false,
            selector: row => row?.customer || "",
            width: "10rem"
        },
        {
            name: "Amount",
            sortable: false,
            omit: false,
            selector: row => row?.receipt_amount || 0,
            width: "10rem"
        },
        {
            name: "Receipt Type",
            sortable: false,
            omit: false,
            selector: row => row?.receipt_type || "",
            width: "10rem"
        },
        {
            name: "Status",
            sortable: false,
            omit: false,
            selector: row => row?.receipt_status || "",
            width: "10rem"
        },
        {
            name: "Created By",
            sortable: false,
            omit: false,
            selector: row => row?.created_by || ""
        }
    ]
    return (
        <>
            <DataTable
                title=""
                columns={tableColumns}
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

export default ReceiptPaymentListTable