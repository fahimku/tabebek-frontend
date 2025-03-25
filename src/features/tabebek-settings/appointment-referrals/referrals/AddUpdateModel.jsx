import { AccordionDetails, AccordionSummary, Box, Grid, MenuItem } from "@mui/material";
import { t } from "i18next";
import { useForm } from "react-hook-form";
import MuiAutoComplete from "src/components/form/MuiAutoComplete";
import MuiSelect from "src/components/form/MuiSelect";
import MuiSubmitBtn from "src/components/form/MuiSubmitBtn";
import MuiTextField from "src/components/form/MuiTextField";
import CustomDatePicker from "src/components/form/ReactDatePicker";
import MuiSideModal from './../../../../components/ui/MuiSideModal/index';
import { AccordionStyle, HeadTitle } from "src/services/shared/sharedStyle";
import { ExpandMore } from "@mui/icons-material";
import moment from "moment";
import { useDispatch } from "react-redux";
import { AddReferralSetting, UpdateReferralSetting, ViewReferralSettings } from './config/ReferralSettingApi';
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { handlereferralApptActivityLogs } from "./config/ReferralSettingSlice";
import ReferralLogs from './ReferralLogs';
const AddUpdateModel = ({ open, setOpen, updateData, fetchList, id }) => {

    const dispatch = useDispatch();

    const { singleReferralItem, activityLogs } = useSelector(state => state.ReferralSettingSlice)


    const { userData } = useSelector((state) => state.AuthSlice);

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

    const [logs, setLogs] = useState(null);

    useEffect(() => {
        if (updateData) {
            dispatch(ViewReferralSettings(id)).unwrap().then(({ data }) => {
                if (data?.success) {
                    const newObj = data?.data;
                    setValue("name", newObj?.name);
                    setValue("other_name", newObj?.other_name);
                    setValue("start_date", newObj?.start_date);
                    setValue("end_date", newObj?.end_date);
                    setValue("city", newObj?.city);
                    setValue("discount_type", newObj?.commission_type);
                    setValue("type", newObj?.type);
                    setValue("status", newObj?.status);
                    setValue("commission", newObj?.commission);
                    setLogs(newObj?.log);
                }
            })
        }
    }, [])

    const handleAddUpdate = (data) => {
        const body = {
            id,
            obj: {
                name: data?.name || '',
                other_name: data?.other_name || '',
                type: data?.type || '',
                start_date: moment(data?.start_date).format("DD-MM-YYYY") || '',
                end_date: moment(data?.end_date).format("DD-MM-YYYY") || '',
                city: data?.city || '',
                commission: data?.commission || '',
                commission_type: data?.discount_type || "%",
                status: data?.status,
            }
        }

        dispatch(id ? UpdateReferralSetting(body) : AddReferralSetting(body.obj)).unwrap().then(({ data }) => {
            if (data?.success) {
                setOpen(false);
                fetchList();
            }
        })
    }
    return (
        <MuiSideModal
            open={open}
            close={() => {
                setOpen(false);
            }}
            title={`${updateData ? `Update Referral - ${id}` : 'Add Referral'} `}
            size="sm"
        >
            <Grid
                container
                spacing={2}
                marginBottom
                component={'form'}
                noValidate
                onSubmit={handleSubmit((data) => handleAddUpdate(data))}
                marginTop
            >
                <Grid item xs={12} md={6}>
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
                <Grid item xs={12} md={6}>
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

                <Grid item xs={12} md={6}>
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
                <Grid item xs={12} md={6}>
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
                <Grid item xs={12} md={6}>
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
                <Grid item xs={12} md={6}>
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
                <Grid item xs={12} md={6} display="flex">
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
                <Grid item xs={12} md={6}>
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

                <Grid item xs={12} textAlign={"right"}>
                    <MuiSubmitBtn
                        variant="contained"
                        type="submit"
                        width="5.5rem"
                        height="2.2rem"
                        text={updateData ? t('update') : t('save')}
                    />
                </Grid>
                <Grid item xs={12}>
                    <AccordionStyle>
                        <AccordionSummary expandIcon={<ExpandMore />} aria-controls="panel1a-content" id="panel1a-header">
                            <HeadTitle>Comments & Logs</HeadTitle>
                        </AccordionSummary>
                        <AccordionDetails>

                            {updateData && <ReferralLogs logs={logs} />}
                        </AccordionDetails>
                    </AccordionStyle>
                </Grid>
            </Grid>
        </MuiSideModal>
    )
}

export default AddUpdateModel