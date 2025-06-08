import * as React from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import {
  AddCategory,
  GetAccountTypesTree,
  GetAllCategory,
  UpdateCategory,
} from 'src/features/accounts/config/AccountsApi';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { handleCategoryParentList } from 'src/features/accounts/config/AccountsSlice';

const AddUpdateAccountCategory = ({ open, close, item, mode }) => {
  const dispatch = useDispatch();
  const { categoryList } = useSelector((state) => state.AccountsSlice);
  const { handleSubmit, control, reset, setValue, watch, getValues } = useForm({
    defaultValues: {
      account_category: '',
      arabic_account_category: '',
      tag: 'Balance Sheet',
    },
  });
  console.log({ item });

  useEffect(() => {
    setValue('category_eng', '');
    setValue('category_arb', '');
    setValue('parent_category_id', '');
    if (item?.id && mode === 'Edit') {
      setValue('category_eng', item?.account_category);
      setValue('category_arb', item?.arabic_account_category);
      setValue('tag', item?.tag);
      setValue('parent_category_id', item?.parent_category_information || '');
      // dispatch(GetAllCategory())
      //   .unwrap()
      //   .then(({ data }) => {
      //     if (data.success) {
      //       setValue('category_eng', item?.account_category);
      //       setValue('category_arb', item?.arabic_account_category);
      //       setValue('parent_category_id', item?.parent_category_information || categoryList[0]);
      //     }
      //   });
    } else {
      setValue('tag', item?.tag);
    }
  }, []);

  const handleAccountType = (data) => {
    const body = {
      id: item?.id,
      obj: {
        account_category: data?.category_eng.trim(),
        arabic_account_category: data?.category_arb.trim(),
        tag: data?.tag.trim(),
        parent_category_id: data?.parent_category_id?.id === 0 ? '' : (data?.parent_category_id?.id ?? ''),
      },
    };
    if (item?.id && mode === 'Edit') {
      dispatch(UpdateCategory(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(GetAccountTypesTree());
            reset();
            close();
          }
        });
    } else if (mode === 'Add') {
      dispatch(AddCategory(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(GetAccountTypesTree());
            reset();
            close();
          }
        });
    } else if (mode === 'Child') {
      let objs = {
        account_category: data?.category_eng.trim(),
        arabic_account_category: data?.category_arb.trim(),
        tag: data?.tag.trim(),
        parent_category_id: item?.id,
      };
      dispatch(AddCategory(objs))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(GetAccountTypesTree());
            reset();
            close();
          }
        });
    }
  };

  const handleCategoryOpen = () => {
    dispatch(GetAllCategory())
      .unwrap()
      .then(({ data }) => {
        if (data?.success && item?.id && mode === 'Edit') {
          dispatch(
            handleCategoryParentList({
              id: item?.id,
              check: 'filterParent',
            })
          );
        }
      });
  };

  return (
    <>
      <MuiDialog
        open={open}
        close={close}
        title={mode === 'Add' || mode === 'Child' ? 'Add Type' : 'Update Type'}
        size="xs"
      >
        <Grid
          container
          marginTop
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleAccountType(data))}
        >
          {mode !== 'Child' && (
            <Grid item xs={12}>
              <MuiAutoComplete
                name="parent_category_id"
                label={t('Parent Account Type')}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                list={categoryList}
                getOptionLabel={(option) => option?.account_category || ''}
                // changehandler={(newValue) => {
                //   handleAccount(newValue);
                // }}
                onOpen={() => handleCategoryOpen()}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          )}

          <Grid item xs={12}>
            <MuiTextField
              name="category_eng"
              label={t('English Name')}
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
              name="category_arb"
              label={t('Other Name')}
              isRequired={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiAutoComplete
              name="tag"
              label={t('Tag')}
              isRequired={true}
              disabled={mode === 'Child' || item?.parent_category_id}
              disableClearable={true}
              isOptionEqualToValue={(option, value) => option === value}
              list={['Balance Sheet', 'Profit and Loss']}
              getOptionLabel={(option) => option || 'Balance Sheet'}
              control={control}
              rules={{
                required: true,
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
            <MuiSubmitBtn type="button" width="6rem" height="2.2rem" text="Cancel" onClick={() => close()} />
            <MuiSubmitBtn
              variant="contained"
              type="submit"
              height="2.2rem"
              text={mode === 'Add' ? 'Add' : mode === 'Edit' ? 'Update' : 'Add Child'}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default AddUpdateAccountCategory;
// const handleClick = () => {
//   const getChildNodes = (category) => {
//     const children = categoryList?.filter((a) => a.parent_category_id === category.id);
//     return {
//       value: category.id,
//       label: category.account_category,
//       children: children.map((c) => getChildNodes(c)),
//     };
//   };
//   const rootAccounts = categoryList?.filter((node) => node.parent_category_id === null);
//   let tree = rootAccounts.map((r) => getChildNodes(r));
//   setCatList(tree);
// };
