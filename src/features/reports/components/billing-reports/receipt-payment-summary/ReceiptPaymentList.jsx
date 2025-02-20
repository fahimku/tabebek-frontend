import { Autocomplete, Box, Grid, IconButton, MenuItem } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { getDateFormate } from 'src/constants/helper';
import { GetDoctorsBUApi, GetReceiptPaymentSummary, GetReportBUApi, GetReportReceptionistUsers } from 'src/features/reports/config/ReportsApi';
import { reportTableWrapper } from '../../insuranceCompanyReports/alrajhi-report/AlrajhiReport';
import { HeadTitle, insuranceStyle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import { MoreVert } from '@mui/icons-material';
import DropDown from 'src/components/ui/DropDown';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { t } from 'i18next';
import SearchPatientForFilter from 'src/components/ui/SearchPatientForFilter';
import MultiSelectDropDown from 'src/components/ui/MuiMultiSelect';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import ReceiptPaymentListTable from './ReceiptPaymentListTable';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import moment from 'moment';
import ReceiptPaymentFooter from './ReceiptPaymentFooter';

const ReceiptPaymentList = () => {
    const dispatch = useDispatch();
    const fetchRef = useRef();
    const { handleSubmit, control, watch, setValue, reset } = useForm({
        defaultValues: {
            business_unit_id: '',
            staff_id: [],
            patient_id: '',
            receipt_type: '', // Pay // Receive
            start_point: 0,
            limit: 10,
            status: '', // Approved // Cancelled
            start_date: "",
            end_date: "",
            created_by_id: [],
        },
    });

    const { receiptPaymentList, reportBUList, reportReceptionistUsersList } = useSelector((state) => state.ReportsSlice);
    const { userData } = useSelector((state) => state.AuthSlice);

    const [show, setShow] = useState(false);

    const [showFilters, setShowFilters] = useState(true);

    const [loading, setLoading] = useState(false);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [doctors, setDoctors] = useState([]);
    const [totalRows, setTotalRows] = useState(0);
    const [clearPatientId, setClearPatientId] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState([])
    const [selectedUsers, setSelectedUsers] = useState([])


    const body = {
        start_point: 0,
        limit: rowsPerPage,
        business_unit_id: [watch('business_unit_id')?.id] || null,
        start_date: watch('start_date') || '',
        end_date: watch('end_date') || '',
        patient_id: watch('patient_id')?.id || '',
        staff_id: watch('staff_id') || [],
        receipt_type: watch('receipt_type') || '',
        status: watch('status') || '',
        created_by_id: watch('created_by_id') || [],
    };

    const fetchList = () => {
        setLoading(true);
        body.business_unit_id = [watch('business_unit_id')?.id || reportBUList[0]?.id] || []
        body.patient_id = watch('patient_id')?.id || '';
        body.start_date = watch('start_date') ? getDateFormate(watch('start_date')) : "";
        body.end_date = watch('end_date') ? getDateFormate(watch('end_date')) : "";
        body.staff_id = watch('staff_id') || [];
        body.receipt_type = watch('receipt_type') === "All" ? '' : watch("receipt_type");
        body.status = watch('status') === "All" ? "" : watch("status");
        body.created_by_id = watch('created_by_id') || [];
        dispatch(GetReceiptPaymentSummary(body))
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

    const handleFilter = (args) => {
        dispatch(handleFiltersAlEtihadReport(args));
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

    const handleRefresh = () => {
        setLoading(true);
        body.business_unit_id = [reportBUList[0]?.id]
        body.start_date = '';
        body.end_date = '';
        body.receipt_type = '';
        body.patient_id = '';
        body.staff_id = [];
        body.status = '';
        body.created_by_id = [];
        body.status = '';
        body.limit = 10;
        body.start_point = 0;
        reset();
        setSelectedDoctor([])
        setSelectedUsers([])
        setClearPatientId(true);
        dispatch(GetReceiptPaymentSummary(body))
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    setTotalRows(data?.total_rows)
                    setLoading(false);
                }
            });
    };

    const downloadExcel = () => {
        const body = {
            start_point: 0,
            limit: totalRows,
            business_unit_id: [watch('business_unit_id')?.id] || null,
            start_date: '',
            end_date: '',
            patient_id: '',
            staff_id: [],
            receipt_type: '',
            status: '',
            created_by_id: [],
        };
        dispatch(GetReceiptPaymentSummary(body))
            .unwrap()
            .then(({ data }) => {
                const flattenedArray =
                    data?.data &&
                    data?.data?.length > 0 &&
                    data?.data?.reduce((result, row) => {
                        result.push([
                            moment(row?.create_date).format("MM-DD-YYYY"),
                            row?.receipt_type === "Receive" ? `REC - ${row?.receipt_number}` : `Pay - ${row?.receipt_number}`,
                            row?.patient_information?.patient_mrn || "",
                            `${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''} `,
                            row?.patient_information?.patient_id || "",
                            row?.patient_information?.country_name || "",
                            row?.business_unit_name || "",
                            row?.practitioner_information[0]?.name || "-",
                            row?.bill_type || "",
                            row?.customer || "",
                            row?.receipt_amount || 0,
                            row?.receipt_type || "",
                            row?.receipt_status || "",
                            row?.created_by || ""
                        ]);
                        return result;
                    }, []);

                handleDownloadXLSX(
                    [
                        [
                            "Date",
                            "Receipt No.",
                            "Patient MRN",
                            "Patient Name",
                            "Patient ID",
                            "Nationality",
                            "Branch",
                            "Practioner",
                            "Bill Type",
                            "Customer",
                            "Amount",
                            "Receipt Type",
                            "Status",
                            "Created By"
                        ],
                        ...(flattenedArray || []),
                    ],
                    'Receipt Payment Reports'
                );
            });

        body.start_date = 0;
        body.limit = rowsPerPage;

    }


    const handlePatientChange = newValue => {
        setValue("patient_id", newValue);
    }

    const filters = (
        <Grid container spacing={2} component="form" marginTop marginBottom={2} noValidate onSubmit={handleSubmit((data) => handleFilters(data))}>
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
                <MultiSelectDropDown
                    name="created_by_id"
                    label={t("Users")}
                    placeholder={"select multiple users"}
                    hideAfter={3}
                    options={reportReceptionistUsersList && reportReceptionistUsersList.length > 0 ? reportReceptionistUsersList.map(({ name }) => name) : []}
                    selected={selectedUsers.map(({ name }) => name) || []}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    getOptionLabel={(option) => option || ""}
                    control={control}
                    onOpen={handleOpenUsers}
                    setSelected={(value) => {
                        // Find selected doctors by name
                        const selctedUsers = reportReceptionistUsersList.filter((user) => value.includes(user.name));

                        // Extract the corresponding IDs
                        const selectedUsersIds = selctedUsers.map((user) => user.id);

                        setSelectedUsers(selctedUsers);

                        setValue("created_by_id", selectedUsersIds);
                    }}
                    optionLabel={"name"}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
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
                <MuiAutoComplete
                    name="receipt_type"
                    label={t('Receipt Type')}
                    list={receipttypeStatusList}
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
            <Box sx={reportTableWrapper}>
                <TitleWrapper>
                    <HeadTitle>
                        <GoBack to="/reports" />
                        Receipt Payment Summary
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
                <ReceiptPaymentListTable
                    tableData={receiptPaymentList?.data}
                    totalRows={totalRows}
                    handlePerRowsChange={handlePerRowsChange}
                    handlePageChange={handlePageChange}
                    loading={loading}
                />
                <Box mt={1}>
                    <ReceiptPaymentFooter />
                </Box>
            </Box>
        </>
    );
};

export default ReceiptPaymentList;


const receiptPaymentStatusList = ['All', 'Approved', 'Cancelled'];
const receipttypeStatusList = ['All', 'Pay', 'Receive'];