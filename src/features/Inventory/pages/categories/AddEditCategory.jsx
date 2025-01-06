import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Autocomplete from '@mui/material/Autocomplete';
import MuiDialog from 'src/components/form/MuiDialog';
import {
  getInventoryParentCategories,
  addInventoryCategory,
  updateInventoryCategory,
  inventoryGenerateCode,
} from './configs/ProductCategoryApi';
import { Button, Grid, TextField } from '@mui/material';
import { editSingleCategory } from './configs/ProductCategorySlice';
import { useSelector, useDispatch } from 'react-redux';

const AddEditCategory = ({ setShow, show, mode, fetchList, setMode }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [parentCatList, setParentCatList] = useState([]);
  const { editSingleCategory: singleCategory } = useSelector((s) => s.InventoryCategoriesSlice);

  const validationSchema = Yup.object({
    parent_id: Yup.mixed().nullable().label('Parent Category'),
    code: Yup.string(),
    name: Yup.string().required('English Name is required'),
    other_name: Yup.string(),
    description: Yup.string(),
    other_description: Yup.string(),
  });

  const formik = useFormik({
    initialValues: {
      parent_id: null,
      code: '',
      name: '',
      other_name: '',
      description: '',
      other_description: '',
    },
    validationSchema,
    onSubmit: (values) => {
      if (values.parent_id) values.parent_id = values.parent_id.id;
      dispatch(
        mode === 'Add' ? addInventoryCategory(values) : updateInventoryCategory({ id: singleCategory.id, ...values })
      )
        .unwrap()
        .then(({ data: { success } }) => {
          if (success) {
            mode === 'Add' && fetchList();
            setShow(!show);
            formik.resetForm();
          }
        });
    },
  });

  useEffect(() => {
    if (mode === 'Add') {
      dispatch(inventoryGenerateCode())
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            formik.setFieldValue('code', data.data.code || '0');
          }
        });
    }

    if (show) {
      dispatch(getInventoryParentCategories())
        .unwrap()
        .then(({ data: { data, success } }) => {
          if (success) {
            setParentCatList(data);
          }
        });
    }
  }, [show]);

  useEffect(() => {
    if (mode === 'Edit') {
      formik.setFieldValue('parent_id', singleCategory?.parent_category_information || null);
      formik.setFieldValue('code', singleCategory?.code || '0');
      formik.setFieldValue('name', singleCategory?.name || '');
      formik.setFieldValue('other_name', singleCategory?.other_name || '');
      formik.setFieldValue('description', singleCategory?.description || '');
      formik.setFieldValue('other_description', singleCategory?.other_description || '');
    }
  }, [singleCategory]);

  return (
    <MuiDialog
      close={() => {
        setShow(!show);
        setMode('');
        dispatch(editSingleCategory(null));
        formik.resetForm();
      }}
      open={show}
      title={mode === 'Add' ? t('add_category') : t('edit_category')}
      size="md"
    >
      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={2} mt={0.05}>
          <Grid item xs={12} sm={6}>
            <Autocomplete
              size="small"
              id="parent_id"
              options={parentCatList || []}
              getOptionLabel={(option) => option.code + ' - ' + option.name}
              getOptionDisabled={(option) => option.code === singleCategory?.code}
              fullWidth
              onChange={(e, value) => formik.setFieldValue('parent_id', value)}
              value={formik.values.parent_id}
              renderInput={(params) => (
                <TextField
                  placeholder="Choose"
                  size="small"
                  {...params}
                  label="Parent Category"
                  variant="outlined"
                  focused
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              InputLabelProps={{ shrink: true }}
              size="small"
              label="Category Code"
              variant="outlined"
              fullWidth
              disabled
              focused
              name="code"
              value={formik.values.code}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size="small"
              label={t('name')}
              variant="outlined"
              error={formik.touched.name && Boolean(formik.errors.name)}
              fullWidth
              name="name"
              focused
              InputLabelProps={{ shrink: true }}
              value={formik.values.name}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size="small"
              error={formik.touched.other_name && Boolean(formik.errors.other_name)}
              label={t('other_name')}
              variant="outlined"
              fullWidth
              focused
              name="other_name"
              value={formik.values.other_name}
              InputLabelProps={{ shrink: true }}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size="small"
              label="English Description"
              variant="outlined"
              fullWidth
              multiline
              focused
              rows={3}
              name="description"
              value={formik.values.description}
              onChange={formik.handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size="small"
              label="Arabic Description"
              variant="outlined"
              fullWidth
              focused
              multiline
              rows={3}
              name="other_description"
              InputLabelProps={{ shrink: true }}
              value={formik.values.other_description}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item xs={12} display={'flex'} justifyContent={'end'}>
            <Button type="submit" variant="contained" color="primary">
              {t('save')}
            </Button>
          </Grid>
        </Grid>
      </form>
    </MuiDialog>
  );
};

export default AddEditCategory;
