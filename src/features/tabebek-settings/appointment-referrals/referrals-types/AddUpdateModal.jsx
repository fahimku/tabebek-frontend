import { Grid } from "@mui/material";
import { set } from "date-fns";
import { t } from "i18next";
import { useForm } from "react-hook-form";
import MuiAutoComplete from "src/components/form/MuiAutoComplete";
import MuiDialog from "src/components/form/MuiDialog"
import MuiSubmitBtn from "src/components/form/MuiSubmitBtn";
import MuiTextField from "src/components/form/MuiTextField";

const AddUpdateModal = ({ open, setOpen, updateData = false }) => {
    const { control , setValue, handleSubmit } = useForm({
        defaultValues: {
            name: "",
            status:""
        }
    })

    const handleAddUpdate = data => {
        console.log(data)
    }

  return (
      <MuiDialog
          open={open}
          close={() => {
              setOpen(false);
          }}
          title={`${updateData ? 'Update' : 'Add'} Referrals Status`}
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
              <Grid item xs={12}>
                    <MuiTextField
                        name="name"
                        label={t('name')}
                        control={control}
                        isRequired={true}
                        rules={{
                        required: true,
                        }}
                    />
                </Grid>
              <Grid item xs={12}>
                    <MuiAutoComplete
                        name="status"
                        label={t('Status')}
                        list={['Internal', 'External']}
                        control={control}
                        getOptionLabel={(option) => option || ''}
                        changehandler={(newValue) => {
                            setValue("status", newValue)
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

export default AddUpdateModal