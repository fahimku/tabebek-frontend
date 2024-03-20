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
import MuiDatePicker from 'src/components/form/MuiDatePicker';

const QuickValueAdjustmentModel = ({ open, setOpen }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      asset: '',
      date: '',
      new_value: '',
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
        title={'Add Asset Value Adjustment'}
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
          <Grid item xs={12}>
            <MuiAutoComplete
              name="asset"
              label={t('Asset')}
              list={[]}
              getOptionLabel={(option) => option || ''}
              control={control}
              isRequired={true}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiDatePicker
              name="date"
              label={t('date')}
              inputFormat="dd-MM-yyyy"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="new_value"
              label={t('New Asset Value')}
              isRequired={true}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12} display={'flex'} justifyContent={'space-between'}>
            <Button
              onClick={() => {
                navigate('/assets/assets-value-adjustment/add');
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

export default QuickValueAdjustmentModel;
