import { Typography } from '@material-ui/core'
import { AccordionDetails, AccordionSummary, Box, Grid, IconButton, MenuItem } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useForm } from 'react-hook-form';
import MuiTextField from "src/components/form/MuiTextField";
import moment from 'moment';
import { handleAddUpdateReferral, handlereferralApptActivityLogs } from "./config/ReferralSettingSlice";
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import CustomDatePicker from "src/components/form/ReactDatePicker";
import MuiAutoComplete from "src/components/form/MuiAutoComplete";
import { t } from 'i18next';
import MuiSelect from "src/components/form/MuiSelect";
import MuiSubmitBtn from "src/components/form/MuiSubmitBtn";
import ServicesPackagesTabs from './ServicesPackagesTabs';
import { AddReferralSetting, UpdateReferralSetting, ViewReferralSettings } from './config/ReferralSettingApi';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import { getFixedAmount } from '../../../../constants/helper';
import { useEffect } from 'react';
import { ExpandMore } from '@mui/icons-material';
import ReferralLogs from "./ReferralLogs"
const AddUpdateReferralSettings = () => {

    const dispatch = useDispatch();

    // const { id } = useParams();

    const { singleReferralItem, selectedpackages, selectedServices, editData } = useSelector(state => state.ReferralSettingSlice)

    const { userData } = useSelector((state) => state.AuthSlice);

    console.log({ selectedpackages })

    const updateData = editData?.id || false;

    useEffect(() => {
        if (editData && editData.id) {
            dispatch(ViewReferralSettings(editData?.id)).unwrap().then(({ data }) => {
                if (data?.success) {
                    setValue("name", data?.data?.name);
                    setValue("other_name", data?.data?.other_name);
                    setValue("type", data?.data?.type);
                    setValue("start_date", data?.data?.start_date ? moment(data?.data?.start_date).format('YYYY-MM-DD') : '');
                    setValue("end_date", data?.data?.emd_date ? moment(data?.data?.end_date).format('YYYY-MM-DD') : '');
                    setValue("city", data?.data?.city);
                    setValue("commission", data?.data?.commission);
                    setValue("discount_type", data?.data?.discount_type);
                    setValue("status", data?.data?.status);
                }
            })
        }
    }, [])


    const { control, handleSubmit, setValue, watch } = useForm({
        defaultValues: {
            name: "",
            other_name: "",
            type: "",
            start_date: "",
            end_date: "",
            city: "",
            commission: "",
            discount_type: '%',
            status: "",

        }
    });
    const bodySer = selectedServices?.map(item => ({
        id: item?.id,
        price: item?.price,
        discount: getFixedAmount(item?.discount),
        discount_amount: item?.discount_amount,
        discount_type: item?.discount_type,
        net_amount: item?.net_amount
    }))

    const bodyPkg = selectedpackages?.map(item => ({
        id: item?.id,
        price: item?.price,
        services: item?.services?.map(service => ({
            id: service?.id,
            package_service_id: service?.package_service_id,
            price: service?.price,
            quantity: service?.quantity,
            discount: getFixedAmount(service?.discount),
            discount_amount: service?.discount_amount,
            discount_type: service?.discount_type,
            net_amount: service?.net_amount
        }))
    }))

    const handleAddUpdate = (data) => {
        const body = {
            id: editData?.id,
            obj: {
                name: data?.name || '',
                other_name: data?.other_name || '',
                type: data?.type || '',
                start_date: watch("start_date") ? moment(data?.start_date).format("DD-MM-YYYY") : '',
                end_date: watch("end_date") ? moment(data?.end_date).format("DD-MM-YYYY") : '',
                city: data?.city || '',
                commission: data?.commission || '',
                commission_type: data?.discount_type || "%",
                status: data?.status,
                services: bodySer,
                packages: bodyPkg
            }
        }

        dispatch(editData?.id ? UpdateReferralSetting(body) : AddReferralSetting(body.obj)).unwrap().then(({ data }) => {
            if (data?.success) {
                dispatch(handleAddUpdateReferral(false))
            }
        })
    }
    return (
        <>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }} >
                <Box sx={{ display: "flex", alignItems: "center" }} >
                    <IconButton size='small' onClick={() => dispatch(handleAddUpdateReferral(false))} >
                        <ArrowBackIcon color="primary" fontSize='16px' />
                    </IconButton>
                    <Typography variant='subtitle1' color="primary" >{editData?.id ? `Update Referral - ${editData?.code}` : 'Add Referral'}</Typography>
                </Box>
            </Box>
            <Grid container spacing={2} component={"form"} marginTop noValidate onSubmit={handleSubmit((data) => handleAddUpdate(data))} >
                <Grid item xs={12} md={4} sm={6}>
                    <MuiTextField
                        name="name"
                        label="Name"
                        control={control}
                        placeholder="Name"
                        isRequired={true}
                        changehandler={newValue => {
                            if (updateData) {
                                dispatch(handlereferralApptActivityLogs({
                                    check: "addUpdate",
                                    id: "Name",
                                    newLog: newValue,
                                    updatedBy: userData?.name,
                                    prevValue: singleReferralItem?.name || '-'
                                }))
                            }
                        }}
                        rules={{
                            required: true
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={4} sm={6}>
                    <MuiTextField
                        name="other_name"
                        label="Other Name"
                        control={control}
                        changehandler={newValue => {
                            if (updateData) {
                                dispatch(handlereferralApptActivityLogs({
                                    check: "addUpdate",
                                    id: "Otehr Name",
                                    newLog: newValue,
                                    updatedBy: userData?.name,
                                    prevValue: singleReferralItem?.other_name || '-'
                                }))
                            }
                        }}
                        placeholder="Other Name"
                        rules={{
                            required: false
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={4} sm={6}>
                    <CustomDatePicker
                        name="start_date"
                        label={t("Start Date")}
                        control={control}
                        selected={watch('start_date')}
                        onChange={(date) => {
                            setValue('start_date', date);
                            if (updateData) {
                                dispatch(handlereferralApptActivityLogs({
                                    check: "addUpdate",
                                    id: "Start Date",
                                    newLog: date,
                                    updatedBy: userData?.name,
                                    prevValue: singleReferralItem?.start_date || '-'
                                }))

                            }
                        }}

                        rules={{
                            required: false
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={4} sm={6}>
                    <CustomDatePicker
                        name="end_date"
                        label={t("End Date")}
                        control={control}
                        selected={watch('end_date')}
                        onChange={(date) => {
                            setValue('end_date', date)
                            if (updateData) {
                                dispatch(handlereferralApptActivityLogs({
                                    check: "addUpdate",
                                    id: "End Date",
                                    newLog: date,
                                    updatedBy: userData?.name,
                                    prevValue: singleReferralItem?.end_date || '-'
                                }))
                            }
                        }
                        }
                        rules={{
                            required: false
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={4} sm={6}>
                    <MuiAutoComplete
                        name="type"
                        label={t('Type')}
                        control={control}
                        list={['Internal', 'External']}
                        getOptionLabel={(option) => option || ''}
                        changehandler={(data) => {
                            setValue('type', data);
                            if (updateData) {
                                dispatch(handlereferralApptActivityLogs({
                                    check: "addUpdate",
                                    id: "Name",
                                    newLog: data,
                                    updatedBy: userData?.name,
                                    prevValue: singleReferralItem?.type || '-'
                                }))
                            }
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={4} sm={6}>
                    <MuiTextField
                        name="city"
                        label="City"
                        control={control}
                        placeholder="City"
                        changehandler={newValue => {
                            if (updateData) {
                                dispatch(handlereferralApptActivityLogs({
                                    check: "addUpdate",
                                    id: "City",
                                    newLog: newValue,
                                    updatedBy: userData?.name,
                                    prevValue: singleReferralItem?.city || '-'
                                }))
                            }
                        }}
                        rules={{
                            required: false
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={4} sm={6} display="flex">
                    <Box
                        sx={{
                            width: '75%',
                            '.MuiOutlinedInput-root fieldset': {
                                borderRadius: '4px 0 0 4px !important',
                            },
                        }}
                    >
                        <MuiTextField
                            label={`Commission`}
                            name="commission"
                            type="number"
                            inputValue={watch("commission")}
                            changehandler={newValue => {
                                setValue("commission", newValue)
                                if (watch("discount_type" === "%")) {
                                    if (watch("commission") > 100) {
                                        setValue("commission", "100")
                                    }
                                }
                                if (updateData) {
                                    dispatch(handlereferralApptActivityLogs({
                                        check: "addUpdate",
                                        id: "Commision",
                                        newLog: newValue,
                                        updatedBy: userData?.name,
                                        prevValue: singleReferralItem?.commission || '-'
                                    }))
                                }
                            }}
                            control={control}
                            rules={{
                                required: false,
                            }}
                        />
                    </Box>
                    <Box
                        sx={{
                            width: '25%',
                            '.MuiOutlinedInput-notchedOutline': {
                                borderRadius: '0 4px 4px 0 !important',
                            },


                        }}
                    >
                        <MuiSelect
                            label=""
                            name="discount_type"
                            control={control}
                            rules={{
                                required: false,
                            }}
                            changehandler={newValue => {
                                if (updateData) {
                                    dispatch(handlereferralApptActivityLogs({
                                        check: "addUpdate",
                                        id: "Discount Type",
                                        newLog: newValue,
                                        updatedBy: userData?.name,
                                        prevValue: singleReferralItem?.discount_type || '-'
                                    }))
                                }
                            }}
                        >
                            {['%', 'AMT'].map((option) => (
                                <MenuItem key={option} value={option}>
                                    {option}
                                </MenuItem>
                            ))}
                        </MuiSelect>
                    </Box>
                </Grid>
                <Grid item xs={12} md={4} sm={6}>
                    <MuiAutoComplete
                        name="status"
                        label={t('status')}
                        control={control}
                        list={['Active', 'Inactive']}
                        getOptionLabel={(option) => option || ''}
                        changehandler={(data) => {
                            setValue('status', data);
                            if (updateData) {
                                dispatch(handlereferralApptActivityLogs({
                                    check: "addUpdate",
                                    id: "Name",
                                    newLog: data,
                                    updatedBy: userData?.name,
                                    prevValue: singleReferralItem?.status || '-'
                                }))
                            }
                        }}
                    />
                </Grid>

                <Grid item xs={12}>
                    <ServicesPackagesTabs />
                </Grid>

                {updateData && (
                    <Grid item xs={12}>
                        <AccordionStyle>
                            <AccordionSummary expandIcon={<ExpandMore />} aria-controls="panel1a-content" id="panel1a-header">
                                <HeadTitle>Logs</HeadTitle>
                            </AccordionSummary>
                            <AccordionDetails>
                                <ReferralLogs logs={singleReferralItem?.log} />
                            </AccordionDetails>
                        </AccordionStyle>
                    </Grid>
                )}

                <Grid item xs={12} textAlign={"right"}>
                    <MuiSubmitBtn
                        variant="contained"
                        type="submit"
                        width="5.5rem"
                        height="2.2rem"
                        text={'Save'}
                    />
                </Grid>
            </Grid>
        </>
    )
}

export default AddUpdateReferralSettings