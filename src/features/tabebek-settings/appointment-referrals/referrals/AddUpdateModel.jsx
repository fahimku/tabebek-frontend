import { Grid } from "@mui/material";
import { t } from "i18next";
import { useForm } from "react-hook-form";
import MuiAutoComplete from "src/components/form/MuiAutoComplete";
import MuiDialog from "src/components/form/MuiDialog"
import MuiSubmitBtn from "src/components/form/MuiSubmitBtn";
import MuiTextField from "src/components/form/MuiTextField";
import CustomDatePicker from "src/components/form/ReactDatePicker";

const AddUpdateModel = ({ open, setOpen, updateData = false }) => {
    
    const { control, handleSubmit, setValue, watch } = useForm({
        defaultValues: {
            name: "",
            other_name: "",
            type: "",
            start_date: "",
            end_date: "",
            city: "",
            compression:"",
            status: "",
        }
    })
    const handleAddUpdate = (data) => { 
        console.log(data)
    }
  return (
      <MuiDialog
          open={open}
          close={() => {
              setOpen(false);
          }}
          title={`${updateData ? 'Update' : 'Add'} referral`}
          size="sm"
      >
          <Grid
              container
              spacing={2}
              marginBottom
              component={'form'}
              noValidate
              onSubmit={handleSubmit((data) => handleAddUpdate(data))}
              p={1}
          >
              <Grid item xs={12} md={6}>
                  <MuiTextField 
                      name="name"
                      label="Name"
                      control={control}
                      placeholder="Name"
                        rules={{
                            required: false
                        }}
                  />
              </Grid>
              <Grid item xs={12} md={6}>
                  <MuiTextField 
                      name="other_name"
                      label="Other Name"
                      control={control}
                      placeholder="Other Name"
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
                      }}
                  />
              </Grid>
              <Grid item xs={12} md={6}>
                  <CustomDatePicker
                      name="start_date"
                      label={t("Start Date")}
                      control={control}
                      selected={watch('start_date')}
                      onChange={(date) => setValue('start_date', date)}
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
                      onChange={(date) => setValue('end_date', date)}
                      rules={{
                          required: false
                      }}
                  />
              </Grid>
                <Grid item xs={12} md={6}>
                    <MuiTextField 
                        name="city"
                        label="City"
                        control={control}
                        placeholder="City"
                            rules={{
                                required: false
                            }}
                  />
              </Grid>
                <Grid item xs={12} md={6}>
                    <MuiTextField 
                        name="compression"
                        label="Compression"
                        control={control}
                        placeholder="Compression"
                            rules={{
                                required: false
                            }}
                  />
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
          </Grid>
      </MuiDialog>
  )
}

export default AddUpdateModel