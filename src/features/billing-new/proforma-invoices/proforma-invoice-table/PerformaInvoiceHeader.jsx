import { MoreVert } from '@mui/icons-material'
import { IconButton, MenuItem } from '@mui/material'
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { GetPerformaInvoices, PerformaExport } from './../config/ProformaInvoiceApi';
import moment from 'moment';
import { getInvoiceType } from './../../utils/invoicetype';
import { handleDownloadXLSX } from './../../../../utils/fileFunctions';
import { useSelector } from 'react-redux';
const PerformaInvoiceHeader = ({ totalRows }) => {

    const dispatch = useDispatch();

    const { proformaFilterObj } = useSelector(state => state.ProformaInvoiceSlice);

    const [show, setShow] = useState(false);
    const totalPages = Math.ceil(totalRows / 500);

    console.log({ totalPages })



    const handleDownloadExcel = async () => {
        let allData = [];
        const body = {
            start_point: 0,
            limit: 20,
            search: "",
            bill_type: proformaFilterObj?.bill_type || "",
            patient_id: proformaFilterObj?.patient_id?.id || "",
            start_date: proformaFilterObj?.start_date ? moment(proformaFilterObj?.start_date).format("DD-MM-YYYY") : '',
            end_date: proformaFilterObj?.end_date ? moment(proformaFilterObj?.end_date).format("DD-MM-YYYY") : '',
            created_by_id: proformaFilterObj?.created_by_id?.id || "",
            staff_id: proformaFilterObj?.staff_id?.id || "",
            code: "",
            approved_by_id: proformaFilterObj.approved_by_id?.id || '',
            draft_number: proformaFilterObj?.draft_number || "",
            invoice_number: proformaFilterObj.invoice_number || '',
            status: "",
            appointment_number: proformaFilterObj?.appointment_number || '',
            business_unit_id: "",
            customer_id: "",
            insurance_id: "",
            credit_id: "",
            invoice_status: "",
            zatca_status: proformaFilterObj?.zatca_status || ''
        }

        for (let i = 0; i < totalPages; i++) {
            const info = { ...body, start_point: i, limit: 500 };

            try {
                const { data } = await dispatch(PerformaExport(info)).unwrap();
                if (data?.success && data?.data?.length) {
                    allData = allData.concat(data?.data);
                }
            } catch (error) {
                console.error(`Error fetching page ${i + 1}:`, error);
            }
        }


        if (allData.length >= totalPages) {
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
                    row?.patient_information?.iqama_id_no || "-",
                    row?.patient_information?.country_information?.name,
                    row?.practitioners?.map((i) => i?.name)?.toString(),
                    row?.practitioners[0]?.speciality?.name || "",
                    row?.approval?.map((i) => i?.approval_number || '')?.toString() || '-',
                    insInfo?.name,
                    getInvoiceType(row?.invoice_type),
                    row?.gross_amount || 0,
                    row?.discount_amount || 0,
                    row?.net_before_vat || 0,
                    row?.cash_invoice_information?.co_insurance || 0,
                    row?.cash_invoice_information?.vat_on_co_insurance - row?.cash_invoice_information?.citizen_vat_exemption || 0,
                    row?.cash_invoice_information?.net_amount || 0,
                    row?.actual_type === "Insurance" ? row?.performa_invoice_information?.insurance_receivable : row?.credit_invoice_information?.credit_receivable,
                    row?.actual_type === "Insurance" ? row?.performa_invoice_information?.vat_on_insurance_receivable - row?.performa_invoice_information?.vat_exemption_insurance_receivable : row?.credit_invoice_information?.vat_on_credit_receivable || 0 - row?.credit_invoice_information?.vat_exemption_credit_receivable,
                    row?.actual_type === "Insurance" ? row?.performa_invoice_information?.net_insurance_receivable : row?.credit_invoice_information ? row?.credit_invoice_information?.net_credit_receivable : 0,
                    row?.invoice_status,
                    row?.created_by_information?.name || '-',
                    row?.approved_by_information?.name || "-"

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
                        "Patient ID",
                        "Nationality ",
                        "Practitioner",
                        "speciality ",
                        "Approval No.",
                        "Company",
                        "Type",
                        "Gross Amount",
                        "Discount Amount",
                        "Before Vat",
                        "Patient Share",
                        "Vat On Patient Share ",
                        "Net Patient Share ",
                        "Coinsurance ",
                        "Vat On Coinsurance",
                        "Net Coinsurance",
                        "Status",

                        "Created BY",
                        "Approved By",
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