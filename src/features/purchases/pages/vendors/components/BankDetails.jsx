import React from 'react';
import { useFieldArray } from 'react-hook-form';
import { IconButton, Grid, Button, Box, Typography } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

const BankDetails = ({ control, setValue, watch }) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'bank_detail',
  });

  return (
    <>
      {fields.map((field, index) => (
        <Box sx={{ border: '1px solid rgb(224, 224, 224)', mb: 2, p: 2, borderRadius: '0.3125rem' }}>
          <Grid container spacing={2} key={field.id}>
            <Grid item xs={6}>
              <Typography variant="caption"> {`${index + 1} - ${t('bank_details')}`}</Typography>
            </Grid>
            <Grid item xs={6} textAlign={'right'}>
              <IconButton disabled={index < 2} onClick={() => remove(index)}>
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField name={`bank_detail.${index}.account_title`} label={t('account_title')} control={control} />
            </Grid>

            <Grid item xs={12} md={4}>
              <MuiTextField
                name={`bank_detail.${index}.account_number`}
                label={t('account_number')}
                control={control}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <MuiTextField name={`bank_detail.${index}.account_iban`} label={t('account_iban')} control={control} />
            </Grid>

            <Grid item xs={12} md={4}>
              <MuiTextField
                name={`bank_detail.${index}.account_swift_code`}
                label={t('account_swift_code')}
                control={control}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <MuiTextField
                name={`bank_detail.${index}.account_format`}
                label={t('account_format')}
                control={control}
              />
            </Grid>
          </Grid>
        </Box>
      ))}

      <Box mt={3}>
        <Button
          variant="outlined"
          color="primary"
          size="small"
          onClick={() =>
            append({
              id: '',
              account_title: '',
              account_number: '',
              account_iban: '',
              account_swift_code: '',
              account_format: '',
            })
          }
          startIcon={<AddIcon />}
        >
          {t('item')}
        </Button>
      </Box>
    </>
  );
};

export default BankDetails;
