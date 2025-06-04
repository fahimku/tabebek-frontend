import React, { useEffect } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useDispatch } from 'react-redux';
import { AddLevel, UpdateLevel } from 'src/features/accounts/config/AccountsApi';
import { handleLevelList } from 'src/features/accounts/config/AccountsSlice';

const AddUpdateAccountLevel = ({ item, open, close }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, reset, setValue } = useForm({
    defaultValues: {
      level_eng: '',
      level_arb: '',
      length: null,
    },
  });

  useEffect(() => {
    if (item?.id) {
      setValue('level_eng', item && item?.level);
      setValue('level_arb', item && item?.arabic_level);
      setValue('length', item && item?.length);
    }
  }, []);

  const handleSubmitLevel = (data) => {
    return;
    const body = {
      id: item?.id || '',
      obj: {
        level: data?.level_eng.trim(),
        arabic_level: data?.level_arb.trim(),
        length: data?.length,
      },
    };
    if (item?.id) {
      dispatch(UpdateLevel(body))
        .unwrap()
        .then(({ data }) => {
          dispatch(
            handleLevelList({
              check: 'update',
              item: data?.data,
            })
          );
          handleReset();
        });
    } else {
      dispatch(AddLevel(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleLevelList({
                check: 'add',
                item: data?.data,
              })
            );
            handleReset();
          }
        });
    }
  };

  const handleReset = () => {
    reset();
    close();
  };

  return (
    <>
      <MuiDialog close={close} open={open} title={item?.id ? t('Update Tag') : t('Add New Tag')} size="xs">
        <Grid
          container
          marginTop
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleSubmitLevel(data))}
        >
          <Grid item xs={12}>
            <MuiTextField
              name="level_eng"
              label={t('Tag')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
                validate: function (value) {
                  if (typeof value !== 'string') return 'This field must be text';
                  return value.trim() !== '' || 'Field cannot be empty or whitespace only';
                },
              }}
            />
          </Grid>

          {/* <Grid item xs={12}>
            <MuiTextField
              name="level_arb"
              label="Tag (Arabic)"
              isRequired={true}
              control={control}
              rules={{
                required: true,
                validate: function (value) {
                  if (typeof value !== 'string') return 'This field must be text';
                  return value.trim() !== '' || 'Field cannot be empty or whitespace only';
                },
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <MuiTextField
              type="number"
              name="length"
              label={t('Length')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid> */}
          <Grid
            item
            xs={12}
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <MuiSubmitBtn type="button" width="5.5rem" height="2.2rem" text="Cancel" onClick={() => close()} />
            <MuiSubmitBtn
              variant="contained"
              type="submit"
              width="5.5rem"
              height="2.2rem"
              text={item?.id ? 'Update' : 'Add'}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};
export default AddUpdateAccountLevel;
