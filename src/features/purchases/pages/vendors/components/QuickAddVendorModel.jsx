import React, { useRef } from 'react';
import { Button, Grid } from '@mui/material';
import { HeadTitle, AccordionStyle } from '../../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { AddVendors, UpdateVendors } from '../config/VendorApi';
import MuiDialog from 'src/components/form/MuiDialog';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { AccordionDetails, AccordionSummary } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { country_list } from 'src/services/shared/SharedObjects';

const QuickAddVendorModel = ({ open, setOpen }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      vendor_name: '',
      vendor_group: '',
      vendor_type: '',
      status: '',
      primary_email_id: '',
      primary_mobile1_no: '',
      city: '',
      country: '',
      state: '',
      zip_code: '',
      address_1: '',
      address_2: '',
    },
  });

  const handleAddUpdate = () => {
    const obj = {
      id,
      body: {
        vendor_code: watch('vendor_code'),
        vendor_name: watch('vendor_name'),
        primary_contact_number: watch('primary_contact_number'),
        secondary_contact_number: watch('secondary_contact_number'),
        primary_email_id: watch('primary_email_id'),
        secondary_email_id: watch('secondary_email_id'),
        organization_name: watch('organization_name'),
        website: watch('website'),
        tax_number: watch('tax_number'),
        status: watch('status'),
        account_title: watch('account_title'),
        account_number: watch('account_number'),
        account_iban: watch('account_iban'),
        account_swift_code: watch('account_swift_code'),
        account_format: watch('account_format'),
      },
    };
    if (id) {
      dispatch(UpdateVendors(obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setOpen(false);
          }
        });
    } else {
      dispatch(AddVendors(obj?.body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setOpen(false);
          }
        });
    }
  };

  return (
    <>
      <MuiDialog
        title={'Add Vendor'}
        open={open}
        close={() => {
          setOpen(!open);
        }}
        // isdelete={setIsConfirm}
        text2={t('save')}
        size="sm"
      >
        <Grid
          container
          spacing={2}
          marginTop
          component={'form'}
          noValidate
          onSubmit={handleSubmit((data) => handleAddUpdate())}
        >
          <Grid item xs={12} sm={6}>
            <MuiTextField
              name="vendor_name"
              label={t('Vendor Name')}
              isRequired={true}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <MuiTextField
              name="vendor_group"
              label={t('Vendor Group')}
              isRequired={true}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <MuiTextField
              name="vendor_type"
              label={t('Vendor Type')}
              isRequired={true}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <MuiCheckBox
              name="status"
              label={t('Disabled')}
              isRequired={true}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <AccordionStyle>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <HeadTitle sx={{ fontSize: '.9rem' }}>Primary Contact Details</HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="primary_email_id"
                      label={t('Email')}
                      isRequired={true}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="primary_mobile1_no"
                      label={t('Mobile No')}
                      isRequired={true}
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
            <AccordionStyle>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <HeadTitle sx={{ fontSize: '.9rem' }}>Primary Contact Details</HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="address_1"
                      label={t('Address 1')}
                      isRequired={true}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="city"
                      label={t('City')}
                      isRequired={true}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="address_2"
                      label={t('Address 2')}
                      isRequired={true}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="state"
                      label={t('state')}
                      isRequired={true}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="zip_code"
                      label={t('Zip Code')}
                      isRequired={true}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiAutoComplete
                      name="country"
                      label={t('Select A Country')}
                      list={country_list}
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

          <Grid item xs={12} display={'flex'} justifyContent={'space-between'}>
            <Button
              onClick={() => {
                navigate('/vendors/add-vendor');
              }}
              sx={{ textTransform: 'capitalize' }}
              variant="outlined"
            >
              Edit Full Form
            </Button>
            <Button type="submit" sx={{ textTransform: 'capitalize' }} variant="contained">
              Save
            </Button>
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default QuickAddVendorModel;
