import { Grid } from "@mui/material"
import { t } from "i18next"
import { useEffect } from "react"
import { useSelector } from "react-redux"
import { useParams } from "react-router-dom"
import MuiAutoComplete from "src/components/form/MuiAutoComplete"
import MuiCheckBox from "src/components/form/MuiCheckBox"
import MuiTextField from "src/components/form/MuiTextField"
import CustomDatePicker from "src/components/form/ReactDatePicker"
import { HeadTitle, TitleWrapper } from "src/services/shared/sharedStyle"

const CustomerDetails = ({watch , control, setValue}) => {

    const { id } = useParams();

    const { purchaseOrderBill } = useSelector(state => state.PurchaseBillSlice)
    console.log(purchaseOrderBill)
    useEffect(() => {
        if (purchaseOrderBill?.id || id) {
            setValue("business_unit_id", purchaseOrderBill?.business_unit_information);
            setValue("customer_name", "")
       }
    },[])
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
                    disabled={purchaseOrderBill?.id}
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
                      disabled={!watch("edit_date_time")}
                      onChange={newValue => setValue("create_date", newValue)}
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
                      disabled={!watch("edit_date_time")}
                      onChange={newValue => setValue("create_date", newValue)}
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
                      onChange={newValue => setValue("account_date", newValue)}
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
                      onChange={newValue => setValue("due_date", newValue)}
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