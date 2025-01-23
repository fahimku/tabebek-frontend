import { Grid } from "@mui/material"
import { t } from "i18next"
import { useEffect } from "react"
import { useSelector } from "react-redux"
import { useParams } from "react-router-dom"
import MuiAutoComplete from "src/components/form/MuiAutoComplete"
import MuiTextField from "src/components/form/MuiTextField"
import { HeadTitle, TitleWrapper } from "src/services/shared/sharedStyle"

const VendorDetails = ({ watch, setValue, control }) => {
    const { id } = useParams();
    
        const { purchaseOrderBill } = useSelector(state => state.PurchaseBillSlice)
        useEffect(() => {
            if (purchaseOrderBill?.id ) {
                setValue("business_unit_id", purchaseOrderBill?.business_unit_information);
                setValue("vendor_name", purchaseOrderBill?.vendor_information?.name)
                setValue("vendor_email", purchaseOrderBill?.vendor_information?.email)
                setValue("vendor_phone", purchaseOrderBill?.vendor_information?.phone)
                setValue("vendor_id", purchaseOrderBill?.vendor_information?.id)
           }
        },[])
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
                      list={[]}
                      disabled={purchaseOrderBill?.id}
                      isOptionEqualToValue={(option, value) => option?.id === value?.id}
                      getOptionLabel={(option) => option.name || ''}
                      value={watch('business_unit_id') || ''}
                      changehandler={(newValue) => { setValue("business_unit_id", newValue) }}
                      control={control}
                      isRequired={false}
                      rules={{
                          required: false,
                      }}
                  />
              </Grid>
              <Grid item xs={12} md={6} >
                  <MuiTextField
                      name="vendor_name"
                      label={t("Name")}
                      disabled={purchaseOrderBill?.id}
                      inputValue={watch("vendor_name") || ""}
                      isRequired={false}
                      control={control}
                      rules={{
                          required: false
                      }}
                  />
              </Grid>
              <Grid item xs={12} md={6}>
                  <MuiTextField
                      name="vendor_email"
                      label={t("Email")}
                      disabled={purchaseOrderBill?.id}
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
                      disabled={purchaseOrderBill?.id}
                      inputValue={watch("vendor_phone") || ""}
                      isRequired={false}
                      control={control}
                      rules={{
                          required: false
                      }}
                  />
              </Grid>
          </Grid>
      </>
  )
}

export default VendorDetails