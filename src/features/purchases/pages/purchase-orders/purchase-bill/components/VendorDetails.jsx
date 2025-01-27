import { Grid } from "@mui/material"
import { t } from "i18next"
import MuiAutoComplete from "src/components/form/MuiAutoComplete"
import MuiTextField from "src/components/form/MuiTextField"
import { HeadTitle, TitleWrapper } from "src/services/shared/sharedStyle"

const VendorDetails = ({ watch,  control }) => {
    
        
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
                      disabled={true}
                      isOptionEqualToValue={(option, value) => option?.id === value?.id}
                      getOptionLabel={(option) => option.name || ''}
                      value={watch('business_unit_id') || ''}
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
                      disabled={true}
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
          </Grid>
      </>
  )
}

export default VendorDetails