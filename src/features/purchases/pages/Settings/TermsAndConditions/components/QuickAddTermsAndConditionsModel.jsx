import React, { useRef, useState } from 'react';
import { Box, Button, Grid } from '@mui/material';
import { HeadTitle, AccordionStyle } from 'src/services/shared/sharedStyle';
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
import TextSelectionQuillEditor from 'src/components/ui/TextSelectionQuillEditor';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';

const QuickAddTermsAndConditionsModel = ({ open, setOpen }) => {
  const [contentString, setContentString] = useState('');
  const [quillContent, setQuillContent] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      title: '',
      terms_and_conditions: '',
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

  const handleEmailContent = (html) => {
    setQuillContent(html);
  };

  return (
    <>
      <MuiDialog
        title={
          <Box display={'flex'}>
            Add Terms And Conditions<Box sx={{ ml: 1 }}>{handleStatus('New')}</Box>
          </Box>
        }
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
            <MuiTextField
              name="title"
              label={t('Title')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <Grid item xs={12}>
              <TextSelectionQuillEditor
                value={quillContent}
                onChange={handleEmailContent}
                customString={contentString}
              />
            </Grid>
          </Grid>

          <Grid item xs={12} display={'flex'} justifyContent={'space-between'}>
            <Button
              onClick={() => {
                navigate('/buying/terms-and-conditions/add');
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

export default QuickAddTermsAndConditionsModel;
