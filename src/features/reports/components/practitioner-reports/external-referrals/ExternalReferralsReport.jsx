import { Box, Grid, IconButton, MenuItem } from '@mui/material'
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { HeadTitle, TitleWrapper, Wrapper } from '../../../../../services/shared/sharedStyle';
import GoBack from '../../../../../components/ui/GoBack';
import { MoreVert } from '@mui/icons-material';
import DropDown from '../../../../../components/ui/DropDown';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import { useEffect, useRef, useState } from 'react';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import SearchPatientForFilter from 'src/components/ui/SearchPatientForFilter';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import {
    GetExternalReferral,
    GetPatientReferrals,

    GetReportBUApi,
} from '../../../config/ReportsApi';
import { handleFiltersExternalReferrals, handleFiltersExternalReferralsReset } from '../../../config/ReportsSlice';
import { getDateFormate } from '../../../../../constants/helper';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import ExternalReferralsReportTable from './ExternalReferralsReportTable';
import moment from 'moment';
const ExternalReferralsReport = () => {
    const dispatch = useDispatch();
    const { reportBUList, patientsReferralsData, filtersExternalReferrals, externalReferrals } = useSelector((state) => state.ReportsSlice);
    const fetchRef = useRef(false);
    const { userData } = useSelector((state) => state.AuthSlice);
    const { control, handleSubmit, setValue, watch } = useForm({
        defaultValues:
        {
            "business_unit_id": '',
            "referral_id": "",
            "patient_id": "",
            "order_number": "",
            "invoice_number": "",
            "start_date": "",
            "end_date": ""
        }
    })

    const body = {
        business_unit_id: filtersExternalReferrals?.business_unit_id?.id || '',
        referral_id: filtersExternalReferrals?.referral_id?.id || '',
        patient_id: filtersExternalReferrals?.patient_id?.id || '',
        order_number: filtersExternalReferrals?.order_number || '',
        invoice_number: filtersExternalReferrals?.invoice_number || '',
        start_date: filtersExternalReferrals?.start_date || '',
        end_date: filtersExternalReferrals?.end_date || '',

    }

    const [show, setShow] = useState(false);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [page1, setPage1] = useState(0);
    const [loading, setLoading] = useState(false);
    const [totalRows, setTotalRows] = useState(0)
    const [showFilters, setShowFilters] = useState(true)

    const fetchList = (body) => {
        setLoading(true);
        body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
        body.start_date = filtersExternalReferrals?.start_date ? getDateFormate(filtersExternalReferrals?.start_date) : '';
        body.end_date = filtersExternalReferrals?.end_date ? getDateFormate(filtersExternalReferrals?.end_date) : '';
        body.patient_id = filtersExternalReferrals?.patient_id?.id || '';
        body.invoice_number = filtersExternalReferrals?.invoice_number || '';
        body.order_number = filtersExternalReferrals?.order_number || '',
            body.referral_id = filtersExternalReferrals?.referral_id?.id || ''
        dispatch(GetExternalReferral(body))
            .unwrap()
            .then(({ data }) => {
                setTotalRows(data?.total_rows);
                setLoading(false);
            });
    };


    useEffect(() => {
        if (fetchRef.current) return;
        fetchRef.current = true;
        setValue("referral_id", filtersExternalReferrals?.referral_id)
        if (userData?.id) {
            setLoading(true);

            dispatch(GetReportBUApi(userData?.id))
                .unwrap()
                .then(({ data: { data } }) => {
                    var buId = data?.length > 0 ? data[0]?.id : '';
                    setValue('business_unit_id', buId && data[0]);
                    body.business_unit_id = buId;
                    dispatch(GetExternalReferral(body))
                        .unwrap()
                        .then(({ data }) => {
                            setTotalRows(data?.total_rows);
                            setLoading(false);
                        });
                });
        }
    }, [page1, rowsPerPage]);

    const downloadExcel = () => {
        dispatch(GetExternalReferral(body))
            .unwrap()
            .then(({ data }) => {
                if (data?.success) {
                    const flattenedArray = data?.data?.reduce((result, row, index) => {
                        result.push([
                            `${index + 1}`,
                            `${row?.referral_name}`,
                            row?.business_unit_name,
                            row?.patient_information?.patient_mrn,
                            `${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''}`,
                            row?.patient_information?.iqama_id_no,
                            row?.patient_information?.country_information?.name,
                            `SO - ${row?.order_number}`,
                            `INV - ${row?.invoice_number}`,
                            row?.create_date ? moment(row?.create_date).format("DD-MM-YYYY") : '',
                            row?.service_description_english,
                            row?.price,
                            row?.quantity,
                            row?.gross_amt,
                            row?.discount_amount,
                            row?.net_amount,
                            `${row?.commission} (${row?.commission_type})`,
                            row?.amount


                        ]);
                        return result;
                    }, []);
                    handleDownloadXLSX([
                        [
                            "SN.",
                            "Referral Name",
                            "Business Unit",
                            "Patient Mrn",
                            "Patient Name",
                            "National ID",
                            "Nationality",
                            "Order Number",
                            "Invoice Number",
                            "Invoice Date",
                            "Service Name",
                            "Price",
                            "Quantity",
                            "Gross Amount",
                            "Discount Amount",
                            "Net Amount",
                            "Commission",
                            "Amount",
                        ],
                        ...(flattenedArray || []),
                    ],
                        'External Referrals'
                    );
                }
            });

    }

    const handleFilters = (data) => {
        fetchList(body);
    }
    const handleFilter = (args) => {
        dispatch(handleFiltersExternalReferrals(args));
    };
    const handlePatientChange = (newValue) => {

        handleFilter({ check: 'patient_id', value: newValue });

    };

    const handleRefresh = () => {
        setLoading(true)
        dispatch(handleFiltersExternalReferralsReset());
        setValue("referral_id", null)
        body.business_unit_id = watch('business_unit_id')?.id || reportBUList[0]?.id;
        body.start_date = '';
        body.end_date = '';
        body.patient_id = '';
        body.invoice_number = '';
        body.order_number = '',
            body.referral_id = ''
        // body = filtersExternalReferrals;
        dispatch(GetExternalReferral(body)).unwrap().then(({ data }) => {
            if (data?.success) {
                setLoading(false);
                setTotalRows(data?.total_rows);
            }
        })
    }
    const filters = (
        <Grid
            container
            spacing={2}
            component="form"
            marginTop
            noValidate
            onSubmit={handleSubmit((data) => handleFilters(data))}
        >
            <Grid item xs={12} sm={6} md={3} xl={2}>
                <MuiAutoComplete
                    name="business_unit_id"
                    label={t('branch')}
                    disableClearable={true}
                    list={reportBUList}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option?.name || reportBUList[0]?.name || ''}
                    changehandler={newValue => {
                        handleFilter({ check: 'business_unit_id', value: newValue });

                    }}
                    control={control}
                    rules={{
                        required: false,
                    }}
                    placeholder={t('choose')}
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3} xl={2}>
                <MuiAutoComplete
                    name="referral_id"
                    label="Referral By"
                    disableClearable={false}
                    list={patientsReferralsData}
                    isOptionEqualToValue={(option, value) => option?.name === value?.name}
                    getOptionLabel={option => option?.name || ''}
                    control={control}
                    changehandler={(newValue) => {
                        handleFilter({ check: 'referral_id', value: newValue });
                    }}
                    placeholder="choose"
                    onOpen={() => {
                        dispatch(GetPatientReferrals())
                    }}
                    rules={{
                        required: false
                    }}
                />
            </Grid>
            <Grid item xs={12} sm={6} md={3} xl={2}>
                <SearchPatientForFilter pObj={filtersExternalReferrals?.patient_id} onObjChange={handlePatientChange} />
            </Grid>
            <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
                <MuiTextField
                    name="order_number"
                    label={t('Order Number')}
                    placeholder="123456"
                    inputValue={filtersExternalReferrals?.order_number}
                    changehandler={(newValue) => {
                        handleFilter({ check: 'order_number', value: newValue });
                    }}
                />
            </Grid>
            <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
                <MuiTextField
                    name="invoice_number"
                    label={t('Invoice Number')}
                    placeholder="123456"
                    inputValue={filtersExternalReferrals?.invoice_number}
                    changehandler={(newValue) => {
                        handleFilter({ check: 'invoice_number', value: newValue });
                    }}
                />
            </Grid>
            <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
                <CustomDatePicker
                    selected={filtersExternalReferrals?.start_date}
                    onChange={(newValue) => handleFilter({ check: 'start_date', value: newValue })}
                    className="custom-date-picker"
                    label="Start Date"
                    dateFormat="dd/MM/yyyy"
                    placeholderText="DD/MM/YYYY"
                    isClearable
                />

            </Grid>
            <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
                <CustomDatePicker
                    selected={filtersExternalReferrals?.end_date}
                    onChange={(newValue) => handleFilter({ check: 'end_date', value: newValue })}
                    className="custom-date-picker"
                    label="End Date"
                    dateFormat="dd/MM/yyyy"
                    placeholderText="DD/MM/YYYY"
                    isClearable
                />

            </Grid>
            <Grid item xs={12} md={2}>
                <MuiSubmitBtn text={t('filter')} marginLeft="0px" />
            </Grid>
        </Grid>
    );
    return (
        <>
            <Box sx={reportTableWrapper} >
                <TitleWrapper>
                    <HeadTitle>
                        <GoBack to="/reports" />
                        External Referrals
                    </HeadTitle>
                    <Wrapper>
                        <FilterGroupIcons
                            isShow={showFilters}
                            handleRefresh={handleRefresh}
                            handleFilter={() => setShowFilters(!showFilters)}
                        />
                        <IconButton onClick={(event) => setShow(event.currentTarget)}>
                            <MoreVert />
                        </IconButton>
                        {/* menu */}
                        <DropDown ddlist={[]} control={show} setcontrol={setShow}>
                            <MenuItem disabled>Export as pdf</MenuItem>
                            <MenuItem onClick={() => downloadExcel()}>Export as excel</MenuItem>
                        </DropDown>
                    </Wrapper>
                </TitleWrapper>
                <Box mb={2}>
                    {showFilters && filters}
                </Box>
                <ExternalReferralsReportTable
                    loading={loading}
                    tableData={externalReferrals}
                />
            </Box>
        </>
    )
}

export default ExternalReferralsReport