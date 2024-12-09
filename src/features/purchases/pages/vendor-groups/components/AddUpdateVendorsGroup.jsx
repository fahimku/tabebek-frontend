import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { AccordionDetails, AccordionSummary, Box, Button, Grid } from '@mui/material';
import { AccordionStyle, HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { RandomGeneratedCode } from 'src/services/shared/SharedApi';
import { AddVendorGroup, GetParentVendorGroups, GetSingleVendorGroup, UpdateVendorGroup } from '../config/VendorsGroupsApi';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import GoBack from 'src/components/ui/GoBack';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import LogsComponent from './LogsComponent';
import AccountsTable from './AccountsTable';

const AddUpdateVendorsGroup = () => {
  const [parentGroups, setParentGroups] = useState([]);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      name: '',
      other_name: '',
      is_group: true,
      parent_id: '',
      comment: '',
    },
  });

  const formik = useFormik({
    initialValues: {
      rows: [
        {
          branch: null,
          account: null,
        },
      ],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          branch: Yup.object().required('field is required'),
          account: Yup.object(),
        })
      ),
    }),
    onSubmit: (values) => {},
  });

  useEffect(() => {
    dispatch(GetParentVendorGroups())
      .unwrap()
      .then(({ data: { data, success } }) => {
        success && setParentGroups(data);
      });
    if (id) {
      dispatch(GetSingleVendorGroup(id))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('name', data?.name || '');
          setValue('other_name', data?.other_name || '');
          setValue('parent_id', data?.parent_id || '');
          formik.setFieldValue('rows', branchs || []);
        });
    }
  }, []);

  const handleAddUpdate = (data) => {
    const obj = {
      id,
      body: {
        name: data.name || '',
        other_name: data.other_name || '',
        parent_id: data.parent_id?.id || '',
        is_group: data.is_group || '',
        status: 'Approved',
        comment: data.comment || '',
        branchs: formik.values.rows || [],
      },
    };

    dispatch(id ? UpdateVendorGroup(obj) : AddVendorGroup(obj?.body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate('/vendors-groups');
        }
      });
  };

  return (
    <>
      <Box>
        <TitleWrapper>
          <GoBack to={'/vendors-groups'} />
          <HeadTitle>{id ? t('Update Vendor Group') : t('Add Vendor Group')}</HeadTitle>
        </TitleWrapper>
      </Box>
      <Box sx={boxWrapper}>
        <Grid
          container
          spacing={2}
          marginBottom
          component={'form'}
          noValidate
          onSubmit={handleSubmit((data) => handleAddUpdate(data))}
          p={1}
        >
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="name"
              label={t('name')}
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
              label={t('other_name')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="parent_id"
              label={t('parent_group_name')}
              list={parentGroups || []}
              getOptionLabel={(option) => option.label || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiCheckBox
              name="is_group"
              label={t('Is Group')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <AccordionStyle>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <HeadTitle sx={{ fontSize: '.9rem' }}> Credit Limit</HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <MuiAutoComplete
                      name="default_payment_terms_template"
                      label={t('Default Payment Terms Template')}
                      list={[]}
                      getOptionLabel={(option) => option.label || ''}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                </Grid>
              </AccordionDetails>
            </AccordionStyle>
          </Grid>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('Default Payable Account')}</HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12}>
            <HeadTitle sx={{ fontSize: '.9rem' }}>{t('Accounts')}</HeadTitle>
            <HeadTitle sx={{ fontSize: '.9rem' }}>
              {t('Mention if non-standard receivable account applicable')}
            </HeadTitle>
            <AccountsTable formik={formik} />
          </Grid>

          <Grid item xs={12} textAlign="right">
            <Button
              type="submit"
              onClick={() => formik.handleSubmit()}
              sx={{ textTransform: 'capitalize' }}
              variant="contained"
            >
              {t(id ? 'update' : 'save')}
            </Button>
          </Grid>
          <Grid item xs={12}>
            <AccordionStyle>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <HeadTitle>Comments & Logs</HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <MuiTextField
                  name="comment"
                  label={t('Comment')}
                  rows={3}
                  multiline={true}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
                <LogsComponent />
              </AccordionDetails>
            </AccordionStyle>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddUpdateVendorsGroup;
