import { MoreVert } from '@mui/icons-material'
import { IconButton, MenuItem } from '@mui/material'
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { GetPerformaInvoices } from './../config/ProformaInvoiceApi';
import moment from 'moment';
import { getInvoiceType } from './../../utils/invoicetype';
import { handleDownloadXLSX } from './../../../../utils/fileFunctions';
const PerformaInvoiceHeader = ({ totalRows }) => {

    const dispatch = useDispatch();

    const [show, setShow] = useState(false);
    const totalPages = Math.ceil(totalRows / 500);

    console.log({ totalPages })



    const handleDownloadExcel = async () => {
        let allData = [];
        const body = {
            start_point: 0,
            limit: 500,
            search: "",
            bill_type: "",
            patient_id: "",
            start_date: "",
            end_date: "",
            created_by_id: "",
            staff_id: "",
            code: "",
            approved_by_id: "",
            draft_number: "",
            invoice_number: "",
            status: "",
            appointment_number: "",
            business_unit_id: "",
            customer_id: "",
            insurance_id: "",
            credit_id: "",
            invoice_status: "",
            zatca_status: ""
        }

        for (let i = 0; i < totalPages; i++) {
            const info = { ...body, start_point: i, limit: 500 };

            try {
                const { data } = await dispatch(GetPerformaInvoices(info)).unwrap();
                if (data?.success && data?.data?.length) {
                    allData = allData.concat(data?.data);
                }
            } catch (error) {
                console.error(`Error fetching page ${i + 1}:`, error);
            }
        }


        if (allData.length >= totalRows) {
            // console.log(allData?.length); // Function to handle the XLSX processing
            const falttenedArray = allData && allData?.length > 0 && allData?.reduce((result, row) => {
                const insInfo = JSON.parse(
                    row?.invoice_information?.insurance_info || row?.invoice_information?.credit_info || null
                );
                const handlePerformaVat = (row) => {
                    var newVat = 0;
                    if (getInvoiceType(row?.invoice_type) === 'Credit') {
                        newVat =
                            row?.credit_invoice_information?.vat_on_credit_receivable -
                            row?.credit_invoice_information?.vat_exemption_credit_receivable;
                    } else {
                        newVat = row?.performa_invoice_information?.vat_on_insurance_receivable;
                    }
                    return { newVat };
                };
                result.push([
                    row?.performa_number ? `PRO - ${row?.performa_number}` : `DRFT - ${row?.draft_number}` || '-',
                    row?.create_date ? moment(row?.create_date).format("DD-MM-YYYY") : '-',
                    `${row?.patient_information?.patient_mrn || ''} `,
                    ` ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''
                    } ${row?.patient_information?.family_name || ''} `,
                    row?.practitioners?.map((i) => i?.staff_information?.name)?.toString(),
                    row?.approval?.map((i) => i?.approval_number || '')?.toString() || '-',
                    insInfo?.name,
                    getInvoiceType(row?.invoice_type),
                    getInvoiceType(row?.invoice_type) === 'Credit'
                        ? row?.credit_invoice_information?.credit_receivable
                        : // : row?.performa_invoice_information?.insurance_receivable, waheed sir said to change
                        row?.performa_invoice_information?.net_insurance_receivable,
                    handlePerformaVat(row)?.newVat || '-',
                    row?.invoice_status,

                ]);
                return result;
            }, []);

            await handleDownloadXLSX(
                [
                    [
                        "No.",
                        "Date",
                        "Patient Mrn",
                        "Patient Name",
                        "Practitioner",
                        "Approval No.",
                        "Company",
                        "Type",
                        "Net Amount",
                        "VAT",
                        "Status"
                    ],
                    ...(falttenedArray || []),
                ],
                'Performa'
            );
        }
    }

    const processExcel = async (allData) => {
        const falttenedArray = allData && allData?.length > 0 && allData?.reduce((result, row) => {
            const insInfo = JSON.parse(
                row?.invoice_information?.insurance_info || row?.invoice_information?.credit_info || null
            );
            const handlePerformaVat = (row) => {
                var newVat = 0;
                if (getInvoiceType(row?.invoice_type) === 'Credit') {
                    newVat =
                        row?.credit_invoice_information?.vat_on_credit_receivable -
                        row?.credit_invoice_information?.vat_exemption_credit_receivable;
                } else {
                    newVat = row?.performa_invoice_information?.vat_on_insurance_receivable;
                }
                return { newVat };
            };
            result.push([
                row?.performa_number ? `PRO - ${row?.performa_number}` : `DRFT - ${row?.draft_number}` || '-',
                row?.create_date ? moment(row?.create_date).format("DD-MM-YYYY") : '-',
                `${row?.patient_information?.patient_mrn || ''} `,
                ` ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''
                } ${row?.patient_information?.family_name || ''} `,
                row?.practitioners?.map((i) => i?.staff_information?.name)?.toString(),
                row?.approval?.map((i) => i?.approval_number || '')?.toString() || '-',
                insInfo?.name,
                getInvoiceType(row?.invoice_type),
                getInvoiceType(row?.invoice_type) === 'Credit'
                    ? row?.credit_invoice_information?.credit_receivable
                    : // : row?.performa_invoice_information?.insurance_receivable, waheed sir said to change
                    row?.performa_invoice_information?.net_insurance_receivable,
                handlePerformaVat(row)?.newVat || '-',
                row?.invoice_status,

            ]);
            return result;
        }, []);

        await handleDownloadExcel(
            [
                [
                    "No.",
                    "Date",
                    "Patient Mrn",
                    "Patient Name",
                    "Practitioner",
                    "Approval No.",
                    "Company",
                    "Type",
                    "Net Amount",
                    "VAT",
                    "Status"
                ],
                ...(falttenedArray)
            ],
            "Perform"
        )
    }

    return (
        <>
            <IconButton onClick={(e) => setShow(e.currentTarget)}>
                <MoreVert />
            </IconButton>
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
                <MenuItem onClick={handleDownloadExcel}>Export as excel</MenuItem>
            </DropDown>
        </>
    )
}

export default PerformaInvoiceHeader