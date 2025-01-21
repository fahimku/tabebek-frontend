import { Grid, MenuItem } from "@mui/material"
import { useDispatch } from "react-redux";
import MuiAutoComplete from "src/components/form/MuiAutoComplete"
import { handlePurchaseOrderFilters } from "../config/PurchaseOrderSlice";
import { GetAllVendors } from "../config/PurchaseOrderApi";
import CustomDatePicker from "src/components/form/ReactDatePicker";
import MuiSelect from "src/components/form/MuiSelect";
import MuiTextField from "src/components/form/MuiTextField";
import MuiSubmitBtn from "src/components/form/MuiSubmitBtn";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { t } from "i18next";


const PurchaseOrderFilters = ({ isShowFilters, control , watch }) => {
    const dispatch = useDispatch();
    const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);

    const { filtersPurchaseOrder , allVendors }=  useSelector(state => state.PurchaseOrderSlice)
    

    useEffect(() => {
            if (logedinBusinessunitList?.length > 0) {
                dispatch(
                    handlePurchaseOrderFilters({
                        check: "CHANGE_VALUE",
                        name: "business_unit_id",
                        value: logedinBusinessunitList[0]
                    })
                )
                if (filtersPurchaseOrder?.business_unit_id?.id || logedinBusinessunitList?.length > 0) {
                    const body = { search: '' }
                    dispatch(GetAllVendors(body));
                }
            }
        }, [logedinBusinessunitList])

    const handleBranchChange = newValue => {
        dispatch(
            handlePurchaseOrderFilters({
                check: "CHANGE_VALUE",
                name: "business_unit_id",
                value:newValue
            })
        )
    }

    const handleStartDate = newValue => {
            dispatch(
                handlePurchaseOrderFilters({
                    check: "CHANGE_VALUE",
                    name: "start_date",
                    value: newValue
                })
            )
        }
    
        const handleEndDate = newValue => {
            dispatch(
                handlePurchaseOrderFilters({
                    check: "CHANGE_VALUE",
                    name: "end_date",
                    value: newValue
                })
            )
        }
    
        const handleRequiredBy = newValue => {
            dispatch(
                handlePurchaseOrderFilters({
                    check: "CHANGE_VALUE",
                    name: "required_by",
                    value: newValue
                })
            )
        };
    
    const handlePaidStatus = newValue => {
            dispatch(
                handlePurchaseOrderFilters({
                    check: "CHANGE_VALUE",
                    name: "paid_status",
                    value:newValue
                })
            )
        }
    
        const handleStatus = newValue => {
            dispatch(
                handlePurchaseOrderFilters({
                    check: "CHANGE_VALUE",
                    name: "status",
                    value:newValue
                })
            )
        }
    
        const handleVendorId = newValue => {
            dispatch(
                handlePurchaseOrderFilters({
                    check: "CHANGE_VALUE",
                    name: "vendor_id",
                    value:newValue
                })
            )
        }
    
        const handleDraftNumber = newValue => {
            dispatch(
                handlePurchaseOrderFilters({
                    check: "CHANGE_VALUE",
                    name: "draft_number",
                    value:newValue
                })
            )
        }

  return (
      isShowFilters && (
          <>
              <Grid item xs={12} sm={6} md={3} lg={2}  >
                  <MuiAutoComplete
                        name="business_unit_id"
                        label={t('Business Unit')}
                        list={logedinBusinessunitList}
                        isOptionEqualToValue={(option, value) => option?.id === value?.id}
                        disableClearable={true}
                        getOptionLabel={(option) => option.name || logedinBusinessunitList[0]?.name}
                        value={filtersPurchaseOrder?.business_unit_id || logedinBusinessunitList[0]}
                        changehandler={newValue =>handleBranchChange(newValue)}
                        
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
              </Grid>
              <Grid item xs={12} sm={6} md={3} xl={2}>
                <MuiAutoComplete
                    size="small"
                    name="vendor_id"
                    label={t("Vendors")}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    disableClearable={true}
                    list={allVendors ||[]}
                    disabled={!filtersPurchaseOrder?.business_unit_id}
                    value={watch("vendor_id")?.id || ""}
                    changehandler={newValue => handleVendorId(newValue)}
                    getOptionLabel={option => option?.name || ""}
                    isRequired={false}
                    control={control}
                    rules={{
                        required:false
                    }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3} xl={2}>
                  <CustomDatePicker
                      name="start_date"
                      label={t("Start Date")}
                      selected={filtersPurchaseOrder.start_date}
                      onChange={newValue => handleStartDate(newValue)}
                  />
              </Grid>
              <Grid item xs={12} sm={6} md={3} xl={2}>
                  <CustomDatePicker
                      name="end_date"
                      label={t("End Date")}
                      selected={filtersPurchaseOrder.end_date}
                      onChange={newValue => handleEndDate(newValue)}
                  />
              </Grid>
              <Grid item xs={12} sm={6} md={3} xl={2}>
                  <CustomDatePicker
                      name="required_by"
                      label={t("Required By")}
                      selected={filtersPurchaseOrder.required_by}
                      onChange={newValue => handleRequiredBy(newValue)}
                  />
              </Grid>
              <Grid item xs={12} sm={6} md={3} xl={2}>
                  <MuiSelect
                      name="paid_status"
                      label={t('Paid Staus')}
                      value={filtersPurchaseOrder?.paid_status}
                      changeHandler={(newValue) => handlePaidStatus(newValue)}

                  >
                      <MenuItem value="">Choose</MenuItem>
                      {paidsStatusList.map((item) => (
                          <MenuItem value={item}>{item}</MenuItem>
                      ))}
                  </MuiSelect>
              </Grid>
              <Grid item xs={12} sm={6} md={3} xl={2}>
                  <MuiSelect
                      name="status"
                      label={t('status')}
                      value={filtersPurchaseOrder?.status}
                      changeHandler={(newValue) => handleStatus(newValue)}

                  >
                      <MenuItem value="">Choose</MenuItem>
                      {statusList.map((item) => (
                          <MenuItem value={item}>{item}</MenuItem>
                      ))}
                  </MuiSelect>
              </Grid>
              <Grid item xs={12} sm={6} md={3} xl={2}>
                  <MuiTextField
                      name="draft_number"
                      label={t("Draft Number")}
                      inputValue={filtersPurchaseOrder?.draft_number}
                      changehandler={newValue => handleDraftNumber(newValue)}
                      placeholder="123456"
                  />
              </Grid>

              <Grid item xs={12} sm={6} md={3} xl={2}>
                  <MuiSubmitBtn variant='outlined' text="Filters" />

              </Grid>
          </>
    )
  )
}

export default PurchaseOrderFilters;

const statusList = [
    "Draft",
    "Approved"
]

const paidsStatusList = [
    "Draft",
    "Paid",
    "Unpaid",
    "Partially Paid",
    "Cancelled",
    "Deleted"
]