import { Box, Grid, IconButton, MenuItem } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { reportTableWrapper } from '../../insuranceCompanyReports/alrajhi-report/AlrajhiReport'
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle'
import GoBack from 'src/components/ui/GoBack'
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons'
import { MoreVert } from '@mui/icons-material'
import DropDown from 'src/components/ui/DropDown'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { GetDoctorsBUApi, GetInvoiceSummary, GetReportBUApi, GetReportBUInsurance, GetReportReceptionistUsers } from 'src/features/reports/config/ReportsApi'
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import { useSelector } from 'react-redux'
import { t } from 'i18next'
import SearchPatientForFilter from 'src/components/ui/SearchPatientForFilter'
import MultiSelectDropDown from 'src/components/ui/MuiMultiSelect'
import { GetPatientCreditors } from 'src/features/patients/config/PatientApi'
import CustomDatePicker from 'src/components/form/ReactDatePicker'
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn'
import InvoiceSummaryReportListTable from './InvoiceSummaryReportListTable'
import moment from 'moment'
import { getDateFormate, getFixedAmount } from 'src/constants/helper'
import { handleDownloadXLSX } from 'src/utils/fileFunctions'

const InvoiceSummaryReportList = () => {
    const dispatch = useDispatch();

    const { watch, setValue, reset, handleSubmit, control } = useForm({
        defaultValues: {
            business_unit_id: "",
            credit_company_id: "",
            staff_id: "",
            insurance_company_id: "",
            patient_id: "",
            type: "",
            status: "",
            start_date: "",
            end_date: ""
        }
    });

    const { userData } = useSelector((state) => state.AuthSlice);
    const { reportBUList, invoiceSummaryList, reportBUInsuranceList } = useSelector((state) => state.ReportsSlice);

    const [showFilters, setShowFilters] = useState(true);
    const [show, setShow] = useState(false);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [loading, setLoading] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState([])
    const [creditCompany, setCreditCompany] = useState([])
    const [totalRows, setTotalRows] = useState(0);
    const [doctors, setDoctors] = useState([]);

    const body = {
        start_point: 0,
        limit: rowsPerPage,
        business_unit_id: watch("business_unit_id")?.id || reportBUList[0]?.id,
        credit_company_id: watch("credit_company_id")?.id || "",
        staff_id: watch("staff_id") || "",
        insurance_company_id: watch("insurance_company_id")?.id || "",
        patient_id: watch("patient_id")?.id || "",
        type: watch("type") || '',
        status: watch("status") || "",
        start_date: getDateFormate(watch("start_date")) || "",
        end_date: getDateFormate(watch("end_date")) || ""
    };
    const fetchList = () => {
        setLoading(true);
        body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id || ""
        body.patient_id = watch('patient_id')?.id || '';
        body.start_date = watch('start_date') ? getDateFormate(watch('start_date')) : "";
        body.end_date = watch('end_date') ? getDateFormate(watch('end_date')) : "";
        body.staff_id = watch('staff_id') || [];
        body.type = watch('type') === "All" ? '' : watch("type") || "";
        body.status = watch('status') === "All" ? "" : watch("status");
        body.credit_company_id = watch("credit_company_id")?.id || "";
        body.insurance_company_id = watch("insurance_company_id")?.id || "";
        dispatch(GetInvoiceSummary(body))
            .unwrap()
            .then(({ data }) => {
                setTotalRows(data?.total_rows);
                setLoading(false);
            });
    };



    useEffect(() => {
        if (userData?.id) {
            setLoading(true);
            setValue("business_unit_id", reportBUList[0])
            dispatch(GetReportBUApi(userData?.id))
                .unwrap()
                .then(({ data: { data } }) => {
                    setValue('business_unit_id', data[0]);
                    fetchList();
                });
        }
    }, [rowsPerPage]);
    const handleFilters = (data) => {
        fetchList();
    };

    const handleOpenDoctors = () => {
        if (doctors?.length === 0) {
            dispatch(GetDoctorsBUApi(watch("business_unit_id")?.id))
                .unwrap()
                .then(({ data }) => {
                    setDoctors(data?.data || []);
                });
        }
    };
    const handleOpenUsers = () => {
        dispatch(GetReportReceptionistUsers(watch("business_unit_id")?.id))
    };

    const handlePageChange = (page) => {
        body.start_point = page - 1;
        if (reportBUList?.length !== 0) fetchList();
    };

    const handlePerRowsChange = (newPerPage, page) => {
        body.start_point = 0;
        body.limit = newPerPage;
        if (reportBUList?.length !== 0) fetchList();
        setRowsPerPage(newPerPage);
    };

    const handlePatientChange = newValue => {
        setValue("patient_id", newValue);
    }

    const handleCreditCompany = () => {
        dispatch(GetPatientCreditors())
            .unwrap()
            .then(({ data }) => {
                setCreditCompany(data?.data);
            })
    }

    const handleRefresh = () => {
        setLoading(true)
        body.business_unit_id = reportBUList[0]?.id;
        body.credit_company_id = "";
        body.end_date = "";
        body.insurance_company_id = "";
        body.limit = 10;
        body.patient_id = "";
        body.staff_id = "";
        body.start_date = "";
        body.start_point = 0;
        body.status = "";
        body.type = "";
        reset();
        setSelectedDoctor([]);
        dispatch(GetInvoiceSummary(body))
            .unwrap()
            .then(({ data }) => {
                setTotalRows(data?.total_rows);
                setLoading(false);
            });
    }
    const downloadExcel = () => {
        body.limit = 100000;
        dispatch(GetInvoiceSummary(body))
            .unwrap()
            .then(({ data }) => {
                const flattenedArray =
                    data?.data &&
                    data?.data?.length > 0 &&
                    data?.data?.reduce((result, row) => {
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
                        result.push([
                            moment(row?.create_date).format("DD-MM-YYYY"),
                            row?.invoice_number ? `INV - ${row?.invoice_number}` : `POR - ${row?.performa_number}` || "",
                            `SO - ${row?.order_number}` || "",
                            row?.patient_information?.patient_mrn || "",
                            `${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''} `,
                            row?.patient_information?.iqama_id_no || "",
                            row?.patient_information?.country_name || "",
                            BusinessInfo(row)?.name || "",
                            row?.practitioner_information[0]?.name || "-",
                            // row?.practitioner_information[0]?.specialities || "",
                            row?.invoice_type || "",
                            row?.invoice_type === "Cash" ? "Cash" : row?.invoice_type === "Insurance" ? InsuranceInfo(row)?.name : CreditInfo(row)?.name,
                            row?.calculation?.gross || 0,
                            row?.calculation?.discount || 0,
                            row?.calculation?.before_vat || 0,
                            getFixedAmount(row?.calculation?.patient_vat + row?.calculation?.ins_credit_vat) || 0,
                            getFixedAmount(row?.calculation?.patient_vat_exemption + row?.calculation?.ins_credit_vat_exempt) || 0,
                            row?.calculation?.net_amount || 0,
                            row?.invoice_status || 0,
                            row?.invoice_information?.created_by || ""
                        ]);
                        return result;
                    }, []);

                handleDownloadXLSX(
                    [
                        [
                            "Date",
                            "INV No.",
                            "SO NO.",
                            "Patient MRN",
                            "Patient Name",
                            "Patient ID",
                            "Nationality",
                            "Branch",
                            "Practioner",
                            // "Speciality",
                            "Bill Type",
                            "Cash/Insurance/Creditor",
                            "Gross Amt.",
                            "Discount Amt.",
                            "Net before vat",
                            "Vat",
                            "Vat Excemption",
                            "Net Amt.",
                            "Status",
                            "Created By",
                        ],
                        ...(flattenedArray || []),
                    ],
                    'Invoice  Reports'
                );
            });

        body.start_date = 0;
        body.limit = rowsPerPage;

    }

    const filters = (
        <Grid container spacing={2} marginTop marginBottom={2} component="form" noValidate onSubmit={handleSubmit((data) => handleFilters(data))} >
            <Grid item xs={12} md={3} xl={2}>
                <MuiAutoComplete
                    name="business_unit_id"
                    label={t('Branch')}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    disableClearable={true}
                    list={reportBUList}
                    getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={3} xl={2}>
                <SearchPatientForFilter
                    pObj={watch("patient_id")}
                    onObjChange={handlePatientChange}
                />
            </Grid>
            <Grid item xs={12} md={3} xl={2}>
                <MultiSelectDropDown
                    name="staff_id"
                    label={t("practitioner")}
                    placeholder={"select multiple practitoner"}
                    hideAfter={3}
                    options={doctors && doctors.length > 0 ? doctors.map(({ name }) => name) : []}
                    selected={selectedDoctor.map(({ name }) => name) || []}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    getOptionLabel={(option) => option || ""}
                    control={control}
                    onOpen={() => handleOpenDoctors()}
                    setSelected={(value) => {
                        // Find selected doctors by name
                        const selectedDoctors = doctors.filter((doctor) => value.includes(doctor.name));

                        // Extract the corresponding IDs
                        const selectedDoctorIds = selectedDoctors.map((doctor) => doctor.id);

                        setSelectedDoctor(selectedDoctors);

                        setValue("staff_id", selectedDoctorIds);
                    }}
                    optionLabel={"name"}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3} xl={2}>
                <MuiAutoComplete
                    name="type"
                    label={t('Bill Type')}
                    list={billType}
                    getOptionLabel={(option) => option || ''}
                    // changehandler={(newValue) => handlePaymentMode(newValue)}
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>


            {(watch("type") === "Insurance" || watch("type") === "All" || watch("type") === "" || !watch("type")) && (
                <Grid item xs={12} sm={6} md={3} xl={2}>
                    <MuiAutoComplete
                        name="insurance_company_id"
                        label={t('insurance_company')}
                        disableClearable={true}
                        list={reportBUInsuranceList}
                        isOptionEqualToValue={(option, value) => option?.id === value?.id}
                        getOptionLabel={(option) => option?.name || ''}
                        onOpen={() => dispatch(GetReportBUInsurance(watch('business_unit_id')?.id || reportBUList[0]?.id))}
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>
            )}
            {((watch("type") === "Credit" || watch("type") === "All") || watch("type") === "" || !watch("type")) && (
                <Grid item xs={12} sm={6} md={3} xl={2}>
                    <MuiAutoComplete
                        name="credit_company_id"
                        label={t('credit_company_name')}
                        disableClearable={true}
                        list={creditCompany}
                        isOptionEqualToValue={(option, value) => option?.id === value?.id}
                        getOptionLabel={(option) => option?.name || ''}
                        onOpen={handleCreditCompany}
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>
            )}

            <Grid item xs={12} sm={6} md={3} xl={2}>
                <MuiAutoComplete
                    name="status"
                    label={t('status')}
                    list={receiptPaymentStatusList}
                    getOptionLabel={(option) => option || ''}
                    // changehandler={(newValue) => handlePaymentMode(newValue)}
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3} xl={2}>
                <CustomDatePicker
                    label={t('start_date')}
                    selected={watch('start_date')}
                    onChange={(newValue) => setValue('start_date', newValue)}
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3} xl={2}>
                <CustomDatePicker
                    label={t('end_date')}
                    selected={watch('end_date')}
                    onChange={(newValue) => setValue('end_date', newValue)}
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3} xl={2}>
                <MuiSubmitBtn marginLeft="0" text={t('filter')} />
            </Grid>
        </Grid>
    )
    return (
        <>
            <Box sx={reportTableWrapper} >
                <TitleWrapper>
                    <HeadTitle>
                        <GoBack to="/reports" />
                        invoice Summary
                    </HeadTitle>
                    <Wrapper>
                        <FilterGroupIcons
                            isShow={showFilters}
                            handleFilter={() => setShowFilters(!showFilters)}
                            handleRefresh={handleRefresh}
                        />
                        <IconButton onClick={(event) => setShow(event.currentTarget)}>
                            <MoreVert />
                        </IconButton>
                        <DropDown ddlist={[]} control={show} setcontrol={setShow}>
                            <MenuItem>Export as pdf</MenuItem>
                            <MenuItem onClick={downloadExcel}>Export as excel</MenuItem>
                        </DropDown>
                    </Wrapper>
                </TitleWrapper>
                {showFilters && filters}
                <InvoiceSummaryReportListTable
                    tableData={invoiceSummaryList?.data}
                    totalRows={totalRows}
                    handlePerRowsChange={handlePerRowsChange}
                    handlePageChange={handlePageChange}
                    loading={loading}
                />
            </Box>
        </>
    )
}

export default InvoiceSummaryReportList


const billType = ["All", 'Cash', 'Credit', 'Insurance'];
const receiptPaymentStatusList = ['All', 'Approved', 'Cancelled'];