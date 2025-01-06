import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Autocomplete, Button, Grid, TextField } from '@mui/material';
import { addInventoryUniteType, getGlobalInventoryUnitTypes, updateInventoryUnitType } from './configs/UniteTypeApi';
import MuiDialog from 'src/components/form/MuiDialog';
import { editSingleInventoryUnitTypes } from './configs/UniteTypeSlice';
import i18n from 'src/i18n/i18n';

const AddEditCategory = ({ setShow, show, mode, fetchList, setMode }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { globalInventoryUnitType, editSingleInventoryUnitTypes: singleUniteType } = useSelector(
    (s) => s.InventoryUnitTypesSlice
  );

  const validationSchema = Yup.object({
    unit_type: Yup.string().required('English Unite Type is required'),
    unit_type_arabic: Yup.string().required('Arabic Unite Type is required'),
    unit_kind: Yup.mixed().required('Unit Kind is required'),
    representation: Yup.string().required('English Unite Type is required'),
    representation_arabic: Yup.string().required('English Unite Type is required'),
  });

  const formik = useFormik({
    initialValues: {
      unit_type: '',
      unit_type_arabic: '',
      representation: '',
      representation_arabic: '',
      unit_kind: null,
    },
    validationSchema,
    onSubmit: ({ unit_kind, ...values }) => {
      values.unit_kind = unit_kind.title;
      values.unit_kind_arabic = unit_kind.arabic_title;
      dispatch(
        mode === 'Add' ? addInventoryUniteType(values) : updateInventoryUnitType({ id: singleUniteType.id, ...values })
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
    if (mode === 'Edit') {
      formik.setFieldValue(
        'unit_kind',
        { title: singleUniteType?.unit_kind, arabic_title: singleUniteType?.unit_kind_arabic } || null
      );
      formik.setFieldValue('representation_arabic', singleUniteType?.representation_arabic || '');
      formik.setFieldValue('representation', singleUniteType?.representation || '');
      formik.setFieldValue('unit_type', singleUniteType?.unit_type || '');
      formik.setFieldValue('unit_type_arabic', singleUniteType?.unit_type_arabic || '');
    }
  }, [singleUniteType]);

  useEffect(() => {
    dispatch(getGlobalInventoryUnitTypes());
  }, [mode]);

  return (
    <MuiDialog
      close={() => {
        setShow(!show);
        setMode('');
        dispatch(editSingleInventoryUnitTypes(null));
        formik.resetForm();
      }}
      open={show}
      title={mode === 'Add' ? t('add_unit_type') : t('edit_unit_type')}
      size="sm"
    >
      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={2} mt={0.05}>
          <Grid item xs={12} sm={6}>
            <TextField
              focused
              InputLabelProps={{ shrink: true }}
              size="small"
              label="English Unit Type"
              variant="outlined"
              fullWidth
              name="unit_type"
              error={formik.touched.unit_type && Boolean(formik.errors.unit_type)}
              value={formik.values.unit_type}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              focused
              size="small"
              label="Arabic Unit Type"
              variant="outlined"
              fullWidth
              name="unit_type_arabic"
              InputLabelProps={{ shrink: true }}
              value={formik.values.unit_type_arabic}
              onChange={formik.handleChange}
              error={formik.touched.unit_type_arabic && Boolean(formik.errors.unit_type_arabic)}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              focused
              size="small"
              label="English Representation"
              variant="outlined"
              error={formik.touched.representation && Boolean(formik.errors.representation)}
              fullWidth
              name="representation"
              InputLabelProps={{ shrink: true }}
              value={formik.values.representation}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              focused
              size="small"
              error={formik.touched.representation_arabic && Boolean(formik.errors.representation_arabic)}
              label="Arabic Representation"
              variant="outlined"
              fullWidth
              name="representation_arabic"
              value={formik.values.representation_arabic}
              InputLabelProps={{ shrink: true }}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item xs={12}>
            <Autocomplete
              size="small"
              id="parent_id"
              options={globalInventoryUnitType || []}
              getOptionLabel={(option) => option[i18n.dir() === 'ltr' ? 'title' : 'arabic_title']}
              fullWidth
              onChange={(e, value) => formik.setFieldValue('unit_kind', value)}
              value={formik.values.unit_kind}
              isOptionEqualToValue={(option, value) =>
                option[i18n.dir() === 'ltr' ? 'title' : 'arabic_title'] ===
                value[i18n.dir() === 'ltr' ? 'title' : 'arabic_title']
              }
              renderInput={(params) => (
                <TextField
                  focused
                  placeholder="chose"
                  size="small"
                  {...params}
                  label="Unit Kind"
                  variant="outlined"
                  error={formik.touched.unit_kind && Boolean(formik.errors.unit_kind)}
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              )}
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
