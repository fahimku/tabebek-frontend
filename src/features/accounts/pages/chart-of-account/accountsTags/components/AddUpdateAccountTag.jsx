import React, { useEffect } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useDispatch } from 'react-redux';
import { AddTag, UpdateTag, ViewSingleTag } from 'src/features/accounts/config/AccountsApi';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import AccountTagsLogs from './AccountTagsLogs';
import { handleTagList } from 'src/features/accounts/config/AccountsSlice';
import { useSelector } from 'react-redux';

const AddUpdateAccountTag = ({ item, open, close }) => {
  const dispatch = useDispatch();
  const { AccSingleTag } = useSelector((state) => state.AccountsSlice);
  const { handleSubmit, control, reset, setValue } = useForm({
    defaultValues: {
      name: '',
      other_name: '',
      status: true,
    },
  });

  useEffect(() => {
    if (item?.id) {
      dispatch(ViewSingleTag(item?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setValue('name', data?.data?.name);
            setValue('other_name', data?.data?.other_name);
            setValue('status', data?.data?.status);
          }
        });
    }
  }, []);

  const handleSubmitTag = (data) => {
    const body = {
      id: item?.id || '',
      obj: {
        name: data?.name.trim(),
        other_name: data?.other_name.trim(),
        status: data?.status,
      },
    };
    if (item?.id) {
      dispatch(UpdateTag(body))
        .unwrap()
        .then(({ data }) => {
          dispatch(
            handleTagList({
              check: 'update',
              item: data?.data,
            })
          );
          handleReset();
        });
    } else {
      dispatch(AddTag(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleTagList({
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
    dispatch(
      handleTagList({
        check: 'reset',
      })
    );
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
          onSubmit={handleSubmit((data) => handleSubmitTag(data))}
        >
          <Grid item xs={12}>
            <MuiTextField
              name="name"
              label={t('Name')}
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
              name="other_name"
              label="Other Name"
              isRequired={false}
              control={control}
              rules={{
                required: false,
                validate: function (value) {
                  if (typeof value !== 'string') return 'This field must be text';
                  return value.trim() !== '' || 'Field cannot be empty or whitespace only';
                },
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <MuiCheckBox
              name="status"
              label="Status"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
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
          {AccSingleTag?.log && (
            <Grid item xs={12}>
              <AccountTagsLogs logsData={AccSingleTag?.log} />
            </Grid>
          )}
        </Grid>
      </MuiDialog>
    </>
  );
};
export default AddUpdateAccountTag;
