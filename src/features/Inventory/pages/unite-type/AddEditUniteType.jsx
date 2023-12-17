import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import MuiDialog from 'src/components/form/MuiDialog';
import { addInventoryUniteType, updateInventoryCategory, updateInventoryUnitType } from './configs/UniteTypeApi';
import { Button, Grid, TextField } from '@mui/material';
import { editSingleInventoryUnitTypes } from './configs/UniteTypeSlice';
import { useSelector, useDispatch } from 'react-redux';

const AddEditCategory = ({ setShow, show, mode, fetchList, setMode }) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { editSingleInventoryUnitTypes: singleUniteType } = useSelector((s) => s.InventoryUnitTypesSlice);
  const validationSchema = Yup.object({
    unit_type: Yup.string().required('English Unite Type is required'),
    unit_type_arabic: Yup.string().required('Arabic Unite Type is required'),
    unit_kind: Yup.string().required('English Unite Type is required'),
    unit_kind_arabic: Yup.string().required('English Unite Type is required'),
    representation: Yup.string().required('English Unite Type is required'),
    representation_arabic: Yup.string().required('English Unite Type is required'),
  });

  const formik = useFormik({
    initialValues: {
      unit_kind_arabic: '',
      unit_type: '',
      unit_type_arabic: '',
      representation: '',
      representation_arabic: '',
      unit_kind: '',
    },
    validationSchema,
    onSubmit: (values) => {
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
      console.log('singleUniteType', singleUniteType);
      formik.setFieldValue('unit_kind_arabic', singleUniteType?.unit_kind_arabic || '');
      formik.setFieldValue('unit_kind', singleUniteType?.unit_kind || '');
      formik.setFieldValue('representation_arabic', singleUniteType?.representation_arabic || '');
      formik.setFieldValue('representation', singleUniteType?.representation || '');
      formik.setFieldValue('unit_type', singleUniteType?.unit_type || '');
      formik.setFieldValue('unit_type_arabic', singleUniteType?.unit_type_arabic || '');
    }
  }, [singleUniteType]);

  return (
    <MuiDialog
      close={() => {
        setShow(!show);
        setMode('');
        dispatch(editSingleInventoryUnitTypes(null));
        formik.resetForm();
      }}
      open={show}
      title={mode === 'Add' ? t('Add Unit Type') : t('Edit Unit Type')}
      size="md"
    >
      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={2} mt={0.05}>
          <Grid item xs={12} sm={6}>
            <TextField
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
          <Grid item xs={12} sm={6}>
            <TextField
              size="small"
              label="English Unit Kind"
              variant="outlined"
              fullWidth
              name="unit_kind"
              error={formik.touched.unit_kind && Boolean(formik.errors.unit_kind)}
              value={formik.values.unit_kind}
              onChange={formik.handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              size="small"
              label="Arabic Unit Kind"
              variant="outlined"
              fullWidth
              name="unit_kind_arabic"
              InputLabelProps={{ shrink: true }}
              value={formik.values.unit_kind_arabic}
              error={formik.touched.unit_kind_arabic && Boolean(formik.errors.unit_kind_arabic)}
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
