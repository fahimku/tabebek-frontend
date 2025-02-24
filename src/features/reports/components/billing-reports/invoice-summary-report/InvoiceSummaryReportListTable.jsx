import { Box, Tooltip } from '@mui/material'
import moment from 'moment'
import React from 'react'
import DataTable from 'react-data-table-component'
import { useNavigate } from 'react-router-dom'
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination'
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate'
import { getFixedAmount } from 'src/constants/helper'
import { customStyles } from 'src/features/billing-new/invoices/invoice-table'

const InvoiceSummaryReportListTable = ({ tableData, totalRows, handlePerRowsChange, handlePageChange, loading }) => {
    const navigate = useNavigate();
    const BusinessInfo = (row) => {
        const info = row?.invoice_information?.business_unit_info;
        return info ? JSON.parse(info) : null;
    };
    const InsuranceInfo = (row) => {
        const info = row?.invoice_information?.insurance_info;
        return info ? JSON.parse(info) : null;
    };

    const CreditInfo = (row) => {
        const info = row?.invoice_information?.credit_info;
        return info ? JSON.parse(info) : null;
    };

    const tableColumns = [
        {
            name: "Date",
            sortable: false,
            omit: false,
            selector: row => moment(row?.create_date).format("DD-MM-YYYY"),
            width: "9rem"
        },
        {
            name: "INV No.",
            sortable: false,
            omit: false,
            selector: row => row?.invoice_number ? `INV - ${row?.invoice_number}` : `POR - ${row?.performa_number}` || "",
            cell: (row) => {
                const iValue = (
                    <Box
                        className="styledLink"
                        onClick={() => {
                            navigate(`/billing/invoices/view-invoice/${row?.brach_invoice_id}`);
                        }}
                    >
                        {row?.invoice_number ? `INV - ${row?.invoice_number}` : `POR - ${row?.performa_number}` || ""}
                    </Box>
                );
                return (
                    <CustomTableCell value={iValue} />

                );
            },
            width: "8rem"
        },
        {
            name: "SO NO.",
            sortable: false,
            omit: false,
            selector: row => `SO - ${row?.order_number}` || "",
            cell: (row) => {
                const iValue = (
                    <Box
                        className="styledLink"
                        onClick={() => {
                            navigate(`/billing/view-service-order/${row?.service_order_id}`);
                        }}
                    >
                        {`SO - ${row?.order_number}` || ""}
                    </Box>
                );
                return (
                    <CustomTableCell value={iValue} />

                );
            },
            width: "8rem"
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
            selector: row => BusinessInfo(row)?.name || "",
            width: "12rem"
        },
        {
            name: "Practioner",
            sortable: false,
            omit: false,
            selector: row => row?.practitioner_information[0]?.name || "",
            width: "12rem"
        },
        // {
        //     name: "Speciality",
        //     sortable: false,
        //     omit: false,
        //     selector: row => row?.practitioner_information[0]?.specialities || "",
        //     width: "12rem"
        // },
        {
            name: "Bill Type",
            sortable: false,
            omit: false,
            selector: row => row?.invoice_type || "",
            width: "12rem"
        },
        {
            name: "Cash/Insurance/Creditor",
            sortable: false,
            omit: false,
            selector: row => row?.invoice_type === "Cash" ? "Cash" : row?.invoice_type === "Insurance" ? InsuranceInfo(row)?.name : CreditInfo(row)?.name,
            width: "12rem"
        },
        {
            name: "Gross Amt.",
            sortable: false,
            omit: false,
            selector: row => row?.calculation?.gross || 0,
            width: "12rem"
        },
        {
            name: "Discount Amt.",
            sortable: false,
            omit: false,
            selector: row => row?.calculation?.discount || 0,
            width: "12rem"
        },
        {
            name: "Net before vat",
            sortable: false,
            omit: false,
            selector: row => row?.calculation?.before_vat || 0,
            width: "12rem"
        },
        {
            name: "Vat",
            sortable: false,
            omit: false,
            selector: row => getFixedAmount(row?.calculation?.patient_vat + row?.calculation?.ins_credit_vat) || 0,
            width: "10rem"
        },
        {
            name: "Vat Excemption",
            sortable: false,
            omit: false,
            selector: row => getFixedAmount(row?.calculation?.patient_vat_exemption + row?.calculation?.ins_credit_vat_exempt) || 0,
            width: "12rem"
        },
        {
            name: "Net Amt.",
            sortable: false,
            omit: false,
            selector: row => row?.calculation?.net_amount || 0,
            width: "10rem"
        },
        {
            name: "Status",
            sortable: false,
            omit: false,
            selector: row => row?.invoice_status || 0,
            width: "10rem"
        },
        {
            name: "Created By",
            sortable: false,
            omit: false,
            selector: row => row?.invoice_information?.created_by || "",
            width: "10rem"
        },

    ]
    return (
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
    )
}

export default InvoiceSummaryReportListTable