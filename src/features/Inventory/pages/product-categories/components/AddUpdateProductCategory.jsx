import React, { useEffect, useState } from 'react';
import { Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiDialog from 'src/components/form/MuiDialog';
import { AddCategory, GetParientCategories, GetSingleCategory, UpdateCategory } from '../config/ProductCategoryApi';
import { handleCategoryList } from '../config/ProductCategorySlice';

const AddUpdateProductCategory = ({ selectedItem, text, show, close }) => {
  const dispatch = useDispatch();
  const { parientCategoriesList } = useSelector((state) => state.ProductCategorySlice);
  const { handleSubmit, control, reset, setValue } = useForm({
    defaultValues: {
      category_name: '',
      category_discription: '',
      parent_id: '',
    },
  });
  //   console.log(categoriesList)

  useEffect(() => {
    if (selectedItem?.id) {
      dispatch(GetSingleCategory(selectedItem?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          console.log(data);
          setValue('category_name', data?.category_name);
          setValue('category_discription', data?.category_discription);
          setValue('parent_id', data?.parent_id);
        });
    }
  }, []);

  const [loading, setLoading] = useState(false);

  const handleParientList = () => {
    setLoading(true);
    if (parientCategoriesList?.length === 0) {
      dispatch(GetParientCategories())
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            setLoading(false);
          }
        });
    }
  };

  const handleCategory = (data) => {
    let newOne = data;
    const body = {
      id: selectedItem?.id,
      obj: data,
    };
    if (selectedItem?.id) {
      dispatch(UpdateCategory(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleCategoryList({
                check: 'update',
                item: newOne,
              })
            );
            handleReset();
          }
        });
    } else {
      dispatch(AddCategory(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleCategoryList({
                check: 'add',
                item: newOne,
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
      <MuiDialog open={show} close={() => handleReset()} title={t(`${text} Category`)} size="xs">
        <Grid
          container
          spacing={2}
          marginTop
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleCategory(data))}
          onReset={() => handleReset()}
        >
          <Grid item xs={12}>
            <MuiTextField
              name="category_name"
              label={t('category name')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="category_discription"
              label={t('category discription')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiSelect
              name="parent_id"
              label={t('parient category')}
              onOpen={(e) => handleParientList()}
              control={control}
              rules={{
                required: false,
              }}
            >
              {loading ? (
                <MenuItem value="">loading...</MenuItem>
              ) : (
                parientCategoriesList?.map((item) => <MenuItem value={item?.id}>{item?.category_name}</MenuItem>)
              )}
            </MuiSelect>
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn width="5.5rem" height="2.2rem" text={selectedItem?.id ? 'Update' : 'Add'} />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default AddUpdateProductCategory;
