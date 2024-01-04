import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Box,
  Grid,
  IconButton,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import { t } from 'i18next';
import { toast } from 'react-toastify';
import TextField from '@mui/material/TextField';
import AddIcon from '@mui/icons-material/Add';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import { accountTableStyle } from 'src/features/accounts/styles';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import MuiModal from 'src/components/ui/MuiModal';
import { useDispatch } from 'react-redux';
import { AddSpeciality, GetSpecialities, UpdateSpeciality } from '../config/SpecialitiesApi';
import MuiDialog from 'src/components/form/MuiDialog';
import { useSelector } from 'react-redux';
import { handleEditData } from '../config/SpecialitiesSlice';

const validationSchema = Yup.object().shape({
  code: Yup.string().required(t('Code is required')),
  name: Yup.string().required(t('Name is required')),
  other_name: Yup.string().required(t('Other Name is required')),
  sub_speciality: Yup.array().of(
    Yup.object().shape({
      name: Yup.string().required(t('Sub Name is required')),
      other_name: Yup.string().required(t('Sub Other Name is required')),
    })
  ),
});

const AddUpdateClassification = ({ show, setShow, mode, fetchList, setMode }) => {
  const [actionIndex, setActionIndex] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const { singleSpecialityObj } = useSelector((s) => s.SpecialitiesSlice);

  const dispatch = useDispatch();

  const initialValues = {
    id: '',
    code: '',
    name: '',
    other_name: '',
    sub_speciality: [{ id: '', name: '', other_name: '' }],
  };

  const hasDuplicates = (array) => {
    return new Set(array).size !== array.length;
  };

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      if (values.sub_speciality && values.sub_speciality.length > 0) {
        const subNames =
          values?.sub_speciality &&
          values?.sub_speciality?.length > 0 &&
          values.sub_speciality.map((item) => item.name);
        const subOtherNames =
          values?.sub_speciality &&
          values?.sub_speciality?.length > 0 &&
          values?.sub_speciality?.map((item) => item.other_name);

        const hasDuplicateName = hasDuplicates(subNames);
        const hasDuplicateOtherName = hasDuplicates(subOtherNames);

        if (hasDuplicateName || hasDuplicateOtherName) {
          return toast.error('Duplicate values found in Sub Specialities.');
        }
      }
      dispatch(mode === 'Add' ? AddSpeciality(values) : UpdateSpeciality(values)).then((data) => {
        if (data.payload.data.success) {
          setShow(!show);
          setMode('');
          formik.resetForm();
          dispatch(GetSpecialities());
        }
      });
    },
  });

  const handleAddSubClassification = () => {
    const sub_speciality = formik.values.sub_speciality;

    // Check if any existing subClassification has at least one empty field
    const hasEmptyField =
      sub_speciality &&
      sub_speciality.length > 0 &&
      sub_speciality.some((sub) => {
        return !sub.name || !sub.other_name;
      });

    if (hasEmptyField) {
      // show a message
      toast.warning('Please fill all Sub Specialities.');
    } else {
      // Add a new subClassification
      formik.setFieldValue('sub_speciality', [...sub_speciality, { id: '', name: '', other_name: '' }]);
    }
  };

  const handleRemoveRow = (index) => {
    if (!formik.values.sub_speciality[index].name && !formik.values.sub_speciality[index].other_name) {
      const updatedRows = [...formik.values.sub_speciality];

      if (updatedRows.length === 1) {
        formik.setFieldValue('sub_speciality', []);
      } else {
        updatedRows.splice(index, 1);
        formik.setFieldValue('sub_speciality', updatedRows);
      }
    } else {
      setActionIndex(index);
      setOpenDelete(true);
    }
  };

  useEffect(() => {
    if (isConfirm) {
      const updatedRows = [...formik.values.sub_speciality];

      if (updatedRows.length === 1) {
        formik.setFieldValue('sub_speciality', []);
      } else {
        updatedRows.splice(actionIndex, 1);
        formik.setFieldValue('sub_speciality', updatedRows);
      }

      // Reset state variables
      setIsConfirm(false);
      setOpenDelete(false);
      setActionIndex(null);
    }
  }, [isConfirm]);

  useEffect(() => {
    if (singleSpecialityObj !== null) {
      formik.setFieldValue('id', singleSpecialityObj?.id);
      formik.setFieldValue('code', singleSpecialityObj?.code);
      formik.setFieldValue('name', singleSpecialityObj?.name);
      formik.setFieldValue('other_name', singleSpecialityObj?.other_name);
      formik.setFieldValue('sub_speciality', singleSpecialityObj?.sub_speciality);
    }
  }, [singleSpecialityObj]);

  return (
    <>
      <MuiDialog
        close={() => {
          setShow(!show);
          setMode('');
          dispatch(handleEditData(null));
          formik.resetForm();
        }}
        open={show}
        title={mode === 'Add' ? t('Add Speciality') : t('Update Speciality')}
        size="md"
      >
        <Box>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={2} mt={0.1}>
              <Grid item xs={12} md={4}>
                <TextField
                  size="small"
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  id="code"
                  name="code"
                  label="Code"
                  value={formik.values.code}
                  onChange={formik.handleChange}
                  error={formik.touched.code && Boolean(formik.errors.code)}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  size="small"
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  id="name"
                  name="name"
                  label="Name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  error={formik.touched.name && Boolean(formik.errors.name)}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  size="small"
                  InputLabelProps={{ shrink: true }}
                  id="other_name"
                  name="other_name"
                  label="Other Name"
                  value={formik.values.other_name}
                  onChange={formik.handleChange}
                  error={formik.touched.other_name && Boolean(formik.errors.other_name)}
                />
              </Grid>
              <Grid item xs={12}>
                <Box>
                  <TitleWrapper>
                    <HeadTitle>{t('Sub Specialities')}</HeadTitle>
                  </TitleWrapper>
                </Box>
                <Paper sx={accountTableStyle}>
                  <TableContainer sx={{ maxHeight: 440, py: 1 }} size="small">
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>No.</TableCell>
                          <TableCell>Name</TableCell>
                          <TableCell>Other Name</TableCell>
                          <TableCell>Action</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {formik.values.sub_speciality.map((subClassification, index) => (
                          <TableRow key={index} hover>
                            <TableCell
                              width={20}
                              sx={{
                                outline: `0.0625rem solid rgb(231, 231, 231)`,
                              }}
                            >
                              {' '}
                              {index + 1}{' '}
                            </TableCell>
                            <TableCell
                              sx={{
                                outline:
                                  formik.touched.sub_speciality?.[index]?.name &&
                                  Boolean(formik.errors.sub_speciality?.[index]?.name)
                                    ? `1px solid #d32f2f`
                                    : `0.0625rem solid rgb(231, 231, 231)`,
                              }}
                            >
                              <TextField
                                fullWidth
                                sx={{
                                  fieldset: {
                                    border: 'none',
                                  },
                                }}
                                size="small"
                                InputLabelProps={{ shrink: true }}
                                name={`sub_speciality[${index}].name`}
                                value={subClassification.name}
                                onChange={formik.handleChange}
                                error={
                                  formik.touched.sub_speciality?.[index]?.name &&
                                  Boolean(formik.errors.sub_speciality?.[index]?.name)
                                }
                              />
                            </TableCell>
                            <TableCell
                              sx={{
                                outline:
                                  formik.touched.sub_speciality?.[index]?.other_name &&
                                  Boolean(formik.errors.sub_speciality?.[index]?.other_name)
                                    ? `1px solid #d32f2f`
                                    : `0.0625rem solid rgb(231, 231, 231)`,
                              }}
                            >
                              <TextField
                                fullWidth
                                size="small"
                                sx={{
                                  fieldset: {
                                    border: 'none',
                                  },
                                }}
                                InputLabelProps={{ shrink: true }}
                                name={`sub_speciality[${index}].other_name`}
                                value={subClassification.other_name}
                                onChange={formik.handleChange}
                                error={
                                  formik.touched.sub_speciality?.[index]?.other_name &&
                                  Boolean(formik.errors.sub_speciality?.[index]?.other_name)
                                }
                              />
                            </TableCell>
                            <TableCell
                              align="center"
                              style={{ border: '0.0625rem solid rgb(231, 231, 231)' }}
                              width={20}
                            >
                              <IconButton onClick={() => handleRemoveRow(index)}>
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Paper>
              </Grid>
              <Grid item xs={12}>
                <Button variant="outlined" textSize="1rem" startIcon={<AddIcon />} onClick={handleAddSubClassification}>
                  {t('Add Row')}
                </Button>
              </Grid>
              <Grid item xs={12} textAlign="right">
                <Button
                  type="button"
                  variant="outlined"
                  sx={{ mr: 1 }}
                  onClick={() => {
                    setShow(!show);
                    setMode('');
                    dispatch(handleEditData(null));
                    formik.resetForm();
                  }}
                >
                  {t('Cancel')}
                </Button>
                <Button type="submit" variant="contained" color="primary">
                  {t('Save')}
                </Button>
              </Grid>
            </Grid>
          </form>
        </Box>
        {openDelete && (
          <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
            <Typography align="center">{t('delete_confirmation_msg')}</Typography>
          </MuiModal>
        )}
      </MuiDialog>
    </>
  );
};

export default AddUpdateClassification;
