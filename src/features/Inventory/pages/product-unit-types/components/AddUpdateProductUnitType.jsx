import React, { useEffect, useState } from 'react';
import { Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiDialog from 'src/components/form/MuiDialog';
import { AddUnitTypes, UpdateUnitTypes } from '../config/ProductUnitTypeApi';
import { handleSingleUnitType, handleUnitTypeList } from '../config/ProductUnitTypeSlice';

const AddUpdateProductunitType = ({ show, close }) => {
  const dispatch = useDispatch();
  const { singleUnitType } = useSelector((state) => state.ProductUnitTypeSlice);
  const { handleSubmit, control, reset, setValue } = useForm({
    defaultValues: {
      unit_type: '',
      representation: '',
      unit_kind: '',
    },
  });
  // console.log(singleUnitType)

  useEffect(() => {
    if (singleUnitType?.id) {
      setValue('unit_type', singleUnitType?.unit_type);
      setValue('representation', singleUnitType?.representation);
      setValue('unit_kind', singleUnitType?.unit_kind);
    }
  }, []);

  const handleUnitType = (data) => {
    const body = {
      id: singleUnitType?.id,
      obj: data,
    };
    if (singleUnitType?.id) {
      let newOne = {
        id: singleUnitType?.id,
        unit_type: data?.unit_type,
        representation: data?.representation,
        unit_kind: data?.unit_kind,
      };
      dispatch(UpdateUnitTypes(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleUnitTypeList({
                check: 'update',
                item: newOne,
              })
            );
            handleReset();
          }
        });
    } else {
      let newOne = data;
      dispatch(AddUnitTypes(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleUnitTypeList({
                check: 'add',
                item: newOne,
              })
            );
            handleReset();
          }
        });
    }
  };

  const handleReset = () => {
    dispatch(handleSingleUnitType({}));
    reset();
    close();
  };

  return (
    <>
      <MuiDialog
        open={show}
        close={() => handleReset()}
        title={t(`${singleUnitType?.id ? 'update' : 'add'} Category`)}
        size="xs"
      >
        <Grid
          container
          spacing={2}
          marginTop
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleUnitType(data))}
          onReset={() => handleReset()}
        >
          <Grid item xs={12}>
            <MuiTextField
              name="unit_type"
              label={t('unit type')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="representation"
              label={t('representation')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiSelect
              name="unit_kind"
              label={t('unit kind')}
              control={control}
              rules={{
                required: false,
              }}
            >
              {['Unit', 'Weight', 'Working time', 'Length/Distance', 'Area', 'Volume']?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn width="5.5rem" height="2.2rem" text={singleUnitType?.id ? 'Update' : 'Add'} />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default AddUpdateProductunitType;
