import { Add } from '@mui/icons-material'
import { Box, Grid } from '@mui/material'
import { t } from 'i18next'
import  { useState } from 'react'
import { useForm } from 'react-hook-form'
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn'
import MuiTextField from 'src/components/form/MuiTextField'
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle'
import ReferralsListTable from './ReferralsListTable'
import AddUpdateModel from './AddUpdateModel'

const ReferralsMain = () => {

    const { control , setValue, handleSubmit, watch } = useForm({
        defaultValues:{
            name: "",
            other_name: "",
            type: "",
        }
    })

    const [open, setOpen] = useState(false)
    

    const handleFilters = (data) => {
        console.log(data)
    }
    
    const filters = (
        <Grid container noValidate spacing={2} marginTop component={"form"} onSubmit={handleSubmit(data => handleFilters(data))}  >
            <Grid item xs={12} md={3} xl={2}>
                <MuiTextField
                    name="name"
                    label={t('name')}
                    placeholder={t('name')}
                    control={control}
                    rules={{
                    required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={3} xl={2}>
                <MuiTextField
                    name="other_name"
                    label={t('Other Name')}
                    placeholder={t('Other Name')}
                    control={control}
                    rules={{
                    required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={3} xl={2} >
                <MuiAutoComplete
                    name="type"
                    label={t('Type')}
                    control={control}
                    list={['External', 'Internal']}
                    getOptionLabel={(option) => option || ''}
                    changehandler={(data) => {
                        setValue('type', data);
                    }}
                    rules={{
                        required:false
                    }}
                />
            </Grid>
            <Grid item xs={12} md={3} xl={2}>
                <MuiSubmitBtn variant='outlined' text={t("filter")} type="submit" />
            </Grid>
        </Grid>
    )


  return (
      <>
          <Box>
              <TitleWrapper>
                  <HeadTitle>{t("Referrals")}</HeadTitle>
                  <Wrapper>
                      <MuiSubmitBtn
                          text={t("new")}
                          type="button"
                          width="5rem"
                          height="2rem"
                          textSize="16px"
                          startIcon={<Add />}
                          onClick={() => {
                              setOpen(true);
                          }}
                      />
                  </Wrapper>
              </TitleWrapper>
          </Box>
          {filters}
          <ReferralsListTable />
          {open && <AddUpdateModel {...{open, setOpen}} />}
      </>
  )
}

export default ReferralsMain