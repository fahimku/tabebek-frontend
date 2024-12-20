import React from 'react';
import { useFieldArray } from 'react-hook-form';
import { IconButton, Grid, Button, Box, Typography } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { handleVendorActivityLogs } from '../config/VendorSlice';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';

const BankDetails = ({ control, setValue, watch }) => {
  const { singleVendor } = useSelector((state) => state.VendorSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const dispatch = useDispatch();
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'bank_detail',
  });
  const { id } = useParams();

  return (
    <>
      {fields.map((field, index) => (
        <Box sx={{ border: '1px solid rgb(224, 224, 224)', mb: 2, p: 2, borderRadius: '0.3125rem' }}>
          <Grid container spacing={2} key={field.id}>
            <Grid item xs={6}>
              <Typography variant="caption"> {`${index + 1} - ${t('bank_details')}`}</Typography>
            </Grid>
            <Grid item xs={6} textAlign={'right'}>
              <IconButton
                disabled={fields.length < 2}
                onClick={() => {
                  remove(index);
                  if (id) {
                    dispatch(
                      handleVendorActivityLogs({
                        check: 'addUpdate',
                        id: `Bank Details`,
                        newLog: 'Row deleted',
                        updatedBy: userData?.name,
                        prevValue: '',
                      })
                    );
                  }
                }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                changehandler={(newValue) => {
                  if (id) {
                    dispatch(
                      handleVendorActivityLogs({
                        check: 'addUpdate',
                        id: `Bank detail ${index + 1} Account Title `,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue:
                          singleVendor?.bank_detail &&
                          singleVendor?.bank_detail[index] &&
                          singleVendor?.bank_detail[index]?.account_title
                            ? singleVendor?.bank_detail[index]?.account_title
                            : '',
                      })
                    );
                  }
                }}
                name={`bank_detail.${index}.account_title`}
                label={t('account_title')}
                control={control}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <MuiTextField
                name={`bank_detail.${index}.account_number`}
                label={t('account_number')}
                changehandler={(newValue) => {
                  if (id) {
                    dispatch(
                      handleVendorActivityLogs({
                        check: 'addUpdate',
                        id: `Bank detail account number `,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue:
                          singleVendor?.bank_detail &&
                          singleVendor?.bank_detail[index] &&
                          singleVendor?.bank_detail[index]?.account_number
                            ? singleVendor?.bank_detail[index]?.account_number
                            : '',
                      })
                    );
                  }
                }}
                control={control}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <MuiTextField
                changehandler={(newValue) => {
                  if (id) {
                    dispatch(
                      handleVendorActivityLogs({
                        check: 'addUpdate',
                        id: `Bank detail IBAN`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue:
                          singleVendor?.bank_detail &&
                          singleVendor?.bank_detail[index] &&
                          singleVendor?.bank_detail[index]?.account_iban
                            ? singleVendor?.bank_detail[index]?.account_iban
                            : '',
                      })
                    );
                  }
                }}
                name={`bank_detail.${index}.account_iban`}
                label={t('account_iban')}
                control={control}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <MuiTextField
                name={`bank_detail.${index}.account_swift_code`}
                label={t('account_swift_code')}
                control={control}
                changehandler={(newValue) => {
                  if (id) {
                    dispatch(
                      handleVendorActivityLogs({
                        check: 'addUpdate',
                        id: `Bank detail swift code`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue:
                          singleVendor?.bank_detail &&
                          singleVendor?.bank_detail[index] &&
                          singleVendor?.bank_detail[index]?.account_iban
                            ? singleVendor?.bank_detail[index]?.account_iban
                            : '',
                      })
                    );
                  }
                }}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              <MuiTextField
                name={`bank_detail.${index}.account_format`}
                label={t('account_format')}
                control={control}
                changehandler={(newValue) => {
                  if (id) {
                    dispatch(
                      handleVendorActivityLogs({
                        check: 'addUpdate',
                        id: `Bank detail account format`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue:
                          singleVendor?.bank_detail &&
                          singleVendor?.bank_detail[index] &&
                          singleVendor?.bank_detail[index]?.account_format
                            ? singleVendor?.bank_detail[index]?.account_format
                            : '',
                      })
                    );
                  }
                }}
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
          onClick={() => {
            append({
              id: '',
              account_title: '',
              account_number: '',
              account_iban: '',
              account_swift_code: '',
              account_format: '',
            });
            if (id) {
              dispatch(
                handleVendorActivityLogs({
                  check: 'addUpdate',
                  id: `Bank Details`,
                  newLog: 'New row added',
                  updatedBy: userData?.name,
                  prevValue: '',
                })
              );
            }
          }}
          startIcon={<AddIcon />}
        >
          {t('item')}
        </Button>
      </Box>
    </>
  );
};

export default BankDetails;
