import React from 'react';
import { useForm } from 'react-hook-form';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { useParams } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import SubClassificationTable from './SubClassificationTable';
import AddIcon from '@mui/icons-material/Add';

const AddUpdateClassification = () => {
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      name: null,
      other_name: '',
    },
  });


  const handleAddSubClassification =()=>{

  }

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <GoBack to="/speciality" />
              <HeadTitle>{id ? t('update Classificaiton') : t('Add Classificaiton')}</HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="name"
              label={t('Name')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="other_name"
              label={t('Other Name')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <SubClassificationTable />
          </Grid>
          <Grid item xs={12}>
            <MuiSubmitBtn
              variant="contained"
              textSize="1rem"
              marginLeft="0px"
              width="12rem"
              height="2.3rem"
              type="button"
              startIcon={<AddIcon />}
              text={t('Sub Classification')}
              onClick={() => handleAddSubClassification()}
            />
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn
              text="Cancel"
              type="button"
              // width="5rem"
              // height="2rem"
              textSize="16px"
              // onClick={() => handleReset()}
            />
            <MuiSubmitBtn
              text="Save"
              variant="contained"
              // width="5rem"
              // height="2rem"
              textSize="16px"
              // onClick={() => handleSpeciality()}
            />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddUpdateClassification;
