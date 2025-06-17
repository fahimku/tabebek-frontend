import { Grid } from "@mui/material"
import { t } from "i18next"
import { useParams } from "react-router-dom"
import MuiCheckBox from "src/components/form/MuiCheckBox"
import MuiTextField from "src/components/form/MuiTextField"
import CustomDatePicker from "src/components/form/ReactDatePicker"
import { HeadTitle, TitleWrapper } from "src/services/shared/sharedStyle"
import { handlePurchaseReceiptActivityLogs } from "../config/PurchaseReceiptSlice"
import { useSelector } from "react-redux"
import { useDispatch } from "react-redux"
import moment from "moment"

const CustomerDetails = ({ watch, control, setValue, setIsDraft , isViewOnly}) => {
    const dispatch = useDispatch()
    const { id } = useParams();

    const { viewPurchaseBill } = useSelector(state => state.PurchaseReceiptSlice);
    const {userData} = useSelector(state => state.AuthSlice)

    return (
        <>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <TitleWrapper>
                        <HeadTitle>{ t("Customer") }</HeadTitle>
                    </TitleWrapper>
                </Grid>
                <Grid item xs={12}  >
                    <MuiTextField
                        name="customer_name"
                        label={t("Name")}
                        disabled={true}
                        inputValue={watch("customer_name") || ""}
                        isRequired={false}
                        control={control}
                        rules={{
                            required: false
                        }}
                    />
                </Grid>
                <Grid item xs={12}>
                    <MuiCheckBox
                            name="edit_date_time"
                            label={t('Edit date and time')}
                        control={control}
                        disabled={isViewOnly}
                        changehandler={newValue => {
                            setValue("edit_date_time", newValue.target.checked);
                            setIsDraft(true)
                            if (id) {
                                dispatch(
                                    handlePurchaseReceiptActivityLogs({
                                        check: "addUpdate",
                                        id: "Edit date and time",
                                        newLogs: newValue.target.checked,
                                        updatedBy: userData?.name,
                                        prevValue: !newValue.target.checked
                                    })
                                )
                            }
                        }}
                            rules={{
                            required: false,
                            }}
                        />
                </Grid>
                <Grid item xs={12} md={6} >
                    <CustomDatePicker
                        name="create_date"
                        label={t("Date")}
                        inputFormat="dd-MM-yyyy"
                        selected={watch("create_date") || ""}
                        disabled={!watch("edit_date_time") || isViewOnly}
                        onChange={newValue => {
                            setValue("create_date", newValue);
                            setIsDraft(true)
                            if (id) {
                                dispatch(
                                    handlePurchaseReceiptActivityLogs({
                                        check: "addUpdate",
                                        id: "Create date",
                                        newLogs: moment(newValue).format("DD-MM-YYYY"),
                                        updatedBy: userData?.name,
                                        prevValue: viewPurchaseBill?.create_date || ""
                                    })
                                )
                            }
                        }}
                        control={control}
                        isRequired={false}
                        rules={{
                            required:false
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6} >
                    <MuiTextField
                        name="create_time"
                        label={t("Time")}
                        type="time"
                        selected={watch("create_time") || ""}
                        // selected={moment(watch("create_time")).format('HH:mm') || ''}
                        disabled={!watch("edit_date_time") || isViewOnly}
                        onChange={newValue => {
                            setValue("create_time", newValue);
                            setIsDraft(true);
                            if (id) {
                                dispatch(
                                    handlePurchaseReceiptActivityLogs({
                                        check: "addUpdate",
                                        id: "Create time",
                                        newLogs: moment(newValue).format("DD-MM-YYYY"),
                                        updatedBy: userData?.name,
                                        prevValue: viewPurchaseBill?.create_time || ""
                                    })
                                )
                            }
                        }}
                        control={control}
                        isRequired={false}
                        rules={{
                            required:false
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <CustomDatePicker
                        name="account_date"
                        label={t("Account Date")}
                        inputFormat="dd-MM-yyyy"
                        selected={watch("account_date") || ""}
                        disabled={isViewOnly}
                        onChange={newValue => {
                            setValue("account_date", newValue);
                            setIsDraft(true)
                            if (id) {
                                dispatch(
                                    handlePurchaseReceiptActivityLogs({
                                        check: "addUpdate",
                                        id: "Account Date",
                                        newLogs: moment(newValue).format("DD-MM-YYYY"),
                                        updatedBy: userData?.name,
                                        prevValue: viewPurchaseBill?.account_date || ""
                                    })
                                )
                            }
                        }}
                        control={control}
                        isRequired={false}
                        rules={{
                            required: false
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <CustomDatePicker
                        name="due_date"
                        label={t("Due Date")}
                        inputFormat="dd-MM-yyyy"
                        selected={watch("due_date") || ""}
                        disabled={isViewOnly}
                        onChange={newValue => {
                            setValue("due_date", newValue);
                            setIsDraft(true)
                            if (id) {
                                handlePurchaseReceiptActivityLogs({
                                    check: "addUpdate",
                                    id: "Due Date",
                                    newLogs: moment(newValue).format("DD-MM-YYYY"),
                                    updatedBy: userData?.name,
                                    prevValue: viewPurchaseBill?.due_date || ""
                                })
                            }
                        }}
                        control={control}
                        isRequired={false}
                        rules={{
                            required: false
                        }}
                    />
                </Grid>
                
            </Grid>
        </>
    )
}

export default CustomerDetails