import { Grid } from "@mui/material"
import { t } from "i18next"
import MuiAutoComplete from "src/components/form/MuiAutoComplete"
import MuiTextField from "src/components/form/MuiTextField"
import { HeadTitle, TitleWrapper } from "src/services/shared/sharedStyle"
import { useSelector } from "react-redux"
import MuiCheckBox from "src/components/form/MuiCheckBox"

const VendorDetails = ({ watch,  control, logedinBusinessunitList, allVendors, isViewOnly, setValue, setIsDraft }) => {
    const {userData} = useSelector(state => state.AuthSlice)
        
    return (
        <>
            <Grid container spacing={2} >
                <Grid item xs={12}>
                    <TitleWrapper>
                        <HeadTitle>{ t("Vendor") }</HeadTitle>
                    </TitleWrapper>
                </Grid> 
                <Grid item xs={12} md={6}>
                    <MuiAutoComplete
                        name="business_unit_id"
                        label={t('Business Unit')}
                        list={logedinBusinessunitList || []}
                        disabled={isViewOnly}
                        isOptionEqualToValue={(option, value) => option?.id === value?.id}
                        getOptionLabel={(option) => option.name || ''}
                        value={watch('business_unit_id') || ''}
                        control={control}
                        isRequired={false}
                        changehandler={(newValue) => {
                            setValue("business_unit_id", newValue)
                            setValue("vendor_name", "");
                            setValue('vendor_email', "");
                            setValue('vendor_phone', "");
                            setValue('vendor_id', "");   
                            setValue('items', []);   
                            setIsDraft(true);
                            // if (id) {
                            //     dispatch(handlePurchaseOrderActivityLogs({
                            //     check: "addUpdate",
                            //     id: "Businees Unit",
                            //     newLog: newValue?.name,
                            //     updatedBy: userData?.name,
                            //     prevValue: updateItemData?.business_unit_information?.name
                            //     }))
                            // }
                            }}
                        rules={{
                            required: false,
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6} >
                    {/* <MuiTextField
                        name="vendor_name"
                        label={t("Name")}
                        //   disabled={true}
                        inputValue={watch("vendor_name") || ""}
                        isRequired={false}
                        control={control}
                        rules={{
                            required: false
                        }}
                    /> */}
                    <MuiAutoComplete
                            size="small"
                            name="vendor_name"
                            label={t("Vendors")}
                            isOptionEqualToValue={(option, value) => option?.id === value?.id}
                            // disableClearable={true}
                            list={allVendors || []}
                            disabled={!watch("business_unit_id")?.id || isViewOnly}
                            value={watch("vendor_name")?.id || ""}
                            changehandler={newValue => {
                            setValue("vendor_name", newValue);
                            setValue('vendor_email', newValue?.email || "");
                            setValue('vendor_phone', newValue?.phone || "");
                            setValue('vendor_id', newValue?.id || "");
                            setValue('items', []);   
                            setIsDraft(true);
                            // if (id) {
                            //     dispatch(
                            //     handleVendorQoutationActivityLogs({
                            //         check: "addUpdate",
                            //         id: "Vendors",
                            //         newLog: newValue?.name,
                            //         updatedBy: userData?.name,
                            //         prevValue: updateItemData?.vendor_information?.name,
                            //     })
                            //     )
                            // }
                            }}
                            getOptionLabel={option => option?.name || ""}
                            isRequired={true}
                            control={control}
                            rules={{
                            required: true
                            }}
                        />
                </Grid>
                <Grid item xs={12} md={6}>
                    <MuiTextField
                        name="vendor_email"
                        label={t("Email")}
                        disabled={true}
                        inputValue={watch("vendor_email") || ""}
                        isRequired={false}
                        control={control}
                        rules={{
                            required: false
                        }}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                    <MuiTextField
                        name="vendor_phone"
                        label={t("Phone")}
                        disabled={true}
                        inputValue={watch("vendor_phone") || ""}
                        isRequired={false}
                        control={control}
                        rules={{
                            required: false
                        }}
                    />
                </Grid>
                <Grid item xs={12}>
                        <MuiCheckBox
                                name="update_stock"
                                label={t('Update Stock')}
                            control={control}
                            disabled={isViewOnly}
                            changehandler={newValue => {
                                setValue("update_stock", newValue.target.checked);
                                setIsDraft(true)
                                // if (id) {
                                //     dispatch(
                                //         handlePurchaseBillActivityLogs({
                                //             check: "addUpdate",
                                //             id: "update stock",
                                //             newLogs: newValue.target.checked,
                                //             updatedBy: userData?.name,
                                //             prevValue: !newValue.target.checked
                                //         })
                                //     )
                                // }
                            }}
                            rules={{
                            required: false,
                            }}
                            />
                    </Grid>
            </Grid>
        </>
    )
}

export default VendorDetails