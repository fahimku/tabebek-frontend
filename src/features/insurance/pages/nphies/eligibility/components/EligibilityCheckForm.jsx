import { t } from 'i18next';
import { HeadTitle, TitleWrapper } from '../../../../../../services/shared/sharedStyle'
import GoBack from 'src/components/ui/GoBack';
import { Box, FormControl, Grid, IconButton, InputAdornment, InputLabel, MenuItem, Select } from '@mui/material';
import { Controller, useForm } from 'react-hook-form';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import { Send } from '@mui/icons-material';
const EligibilityCheckForm = () => {
    const { handleSubmit, control, watch, setValue, setError } = useForm({
        defaultValues: {
            branch: '',
            insurance: '',
            identifier_type: '',
            identifier_id: '',
            id: '',
            mrn: '',
            first_name: '',
            family_name: '',
            birth_date: '',
            isHijri: false,
            hijri_birth_date: '',
            gender: '',
            marital_status: '',
            profession: '',
            memeber_id: '',
            network: '',
            policy_number: '',
            policy_holder: '',
            class_name: '',
            relationship: '',
            process_priority: '',
            service_period_from: '',
            service_period_to: '',
            transfer: false,
            emergency: false,
            purpose: '',
            new_born: false,
            new_born_mrn: '',
            new_born_gender: '',
            new_born_first_name: '',
            new_born_family_name: '',
            new_born_birth_date: '',
        }
    });

    const handleSearchById = () => {
        if (!watch("identifier_id")) {
            setError("identifier_id", true);
            
        }

        if (!watch("id")) {
            setError("id", true);
            
        }
    }

    const handleSubmitEligibility = data => {
        console.log({data})
    }
  return (
      <>
          <TitleWrapper>
              <HeadTitle>
                  <GoBack to="/insurance-dashboard" />
                  {t("Eligibility Check")}
              </HeadTitle>
          </TitleWrapper>
          <Grid component={"form"} container noValidate marginTop spacing={2} onSubmit={handleSubmit(handleSubmitEligibility)} >
              <Grid item xs={12} sm={6} md={3} xl={2}>
                  <MuiAutoComplete
                      name="branch"
                      label={t("Payer")}
                      isOptionEqualToValue={(option, value) => option?.id === value?.id}
                      disableClearable={false}
                      getOptionLabel={(option) => option?.name || ''}
                      control={control}
                      list={[]}
                      isRequired={true}
                      rules={{
                          required: true
                      }}
                  />
              </Grid>
              <Grid item xs={12} sm={6} md={3} xl={2}>
                  <MuiAutoComplete
                      name="insurance"
                      label={t("Insurance")}
                      isOptionEqualToValue={(option, value) => option?.id === value?.id}
                      disableClearable={false}
                      getOptionLabel={(option) => option?.name || ''}
                      control={control}
                      list={[]}
                      isRequired={true}
                      rules={{
                          required: true
                      }}
                  />
              </Grid>
              <Grid item xs={12} sm={6} md={3} xl={2}>
                  <MuiAutoComplete
                      name="identifier_type"
                      label={t("Identifier Type")}
                      isOptionEqualToValue={(option, value) => option?.id === value?.id}
                      disableClearable={false}
                      getOptionLabel={(option) => option?.name || ''}
                      control={control}
                      list={[]}
                      isRequired={true}
                      rules={{
                          required: true
                      }}
                  />
              </Grid>
              <Grid item xs={12} md={4}>
                  <Grid container>
                      <Grid item xs={6}>
                          <MuiAutoComplete
                              name="identifier_id"
                              label={t("Identifier ID")}
                              isOptionEqualToValue={(option, value) => option?.id === value?.id}
                              disableClearable={false}
                              getOptionLabel={(option) => option?.name || ''}
                              control={control}
                              list={[]}
                              isRequired={true}
                              rules={{
                                  required: true
                              }}
                          />
                      </Grid>
                      <Grid item xs={6}>
                          <MuiTextField
                              name="id"
                              label={"ID"}
                              control={control}
                              placeholder={"ID"}
                              isRequired={true}
                              rules={{ required: true }}
                          >
                              <IconButton
                                  onClick={handleSearchById}
                                  variant="contained"
                                  size="small"
                                  edge="end"
                              >
                                  <Send fontSize="small" />
                              </IconButton>
                          </MuiTextField>
                      </Grid>
                      
                  </Grid>
              </Grid>
              <Grid item xs={12} sm={6} md={3} xl={2}>
                  <MuiTextField
                      name="mrn"
                      label={t("MRN")}
                      placeholder={"MRN"}
                      isRequired={true}
                      control={control}
                      rules={{
                          required: true
                      }}
                  />
              </Grid>
              <Grid item xs={12} sm={6} md={3} xl={2}>
                  <MuiTextField
                      name="first_name"
                      label={t("First Name")}
                      placeholder={"First Name"}
                      isRequired={true}
                      control={control}
                      rules={{
                          required: true
                      }}
                  />
              </Grid>
              <Grid item xs={12} sm={6} md={3} xl={2}>
                  <MuiTextField
                      name="family_name"
                      label={t("Family name")}
                      placeholder={"Family Name"}
                      isRequired={true}
                      control={control}
                      rules={{
                          required: true
                      }}
                  />
              </Grid>
              <Grid item xs={12} textAlign={"right"}>
                  <MuiSubmitBtn variant="contained" text={t("Submit")} />
              </Grid>
          </Grid>
      </>
  )
}

export default EligibilityCheckForm