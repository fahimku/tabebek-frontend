import React from 'react';
import { useTranslation } from 'react-i18next';
import { useFormik } from 'formik';
import { Button, Grid, TextField, Typography } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import MuiDialog from 'src/components/form/MuiDialog';

const AddEditCategory = ({ setShow, show, mode }) => {
  const { t } = useTranslation();

  const formik = useFormik({
    initialValues: {
      parentCategory: null,
      categoryCode: '',
      nameEnglish: '',
      nameArabic: '',
      descriptionEnglish: '',
      descriptionArabic: '',
    },
    onSubmit: (values) => {
      // Handle form submission
      console.log('Form values:', values);
      // Add logic to handle form submission, e.g., API call
    },
  });

  return (
    <MuiDialog close={() => setShow(false)} open={true} title={t('Add category')} size="md">
      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={2} mt={.05}>
          <Grid item xs={12} sm={6}>
            {/* Autocomplete for Parent Category */}
            <Autocomplete
              size="small"
              id="parentCategory"
              options={['Option 1', 'Option 2', 'Option 3']}
              getOptionLabel={(option) => option}
              fullWidth
              onChange={(e, value) => formik.setFieldValue('parentCategory', value)}
              value={formik.values.parentCategory}
              renderInput={(params) => (
                <TextField
                  size="small"
                  InputLabelProps={{ shrink: true }}
                  {...params}
                  label="Parent Category"
                  variant="outlined"
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            {/* Textfield for Category Code */}
            <TextField
              InputLabelProps={{ shrink: true }}
              size="small"
              label="Category Code"
              variant="outlined"
              fullWidth
              name="categoryCode"
              value={formik.values.categoryCode}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            {/* Textfield for Name in English */}
            <TextField
              size="small"
              label="Name in English"
              variant="outlined"
              fullWidth
              name="nameEnglish"
              InputLabelProps={{ shrink: true }}
              value={formik.values.nameEnglish}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            {/* Textfield for Name in Arabic */}
            <TextField
              size="small"
              label="Name in Arabic"
              variant="outlined"
              fullWidth
              name="nameArabic"
              value={formik.values.nameArabic}
              InputLabelProps={{ shrink: true }}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            {/* Textfield for Description in English */}
            <TextField
              size="small"
              label="Description in English"
              variant="outlined"
              fullWidth
              multiline
              rows={3}
              name="descriptionEnglish"
              value={formik.values.descriptionEnglish}
              onChange={formik.handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            {/* Textfield for Description in Arabic */}
            <TextField
              size="small"
              label="Description in Arabic"
              variant="outlined"
              fullWidth
              multiline
              rows={3}
              name="descriptionArabic"
              InputLabelProps={{ shrink: true }}
              value={formik.values.descriptionArabic}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item xs={12}>
            {/* Submit button */}
            <Button type="submit" variant="contained" color="primary">
              {t('Submit')}
            </Button>
          </Grid>
        </Grid>
      </form>
    </MuiDialog>
  );
};

export default AddEditCategory;
