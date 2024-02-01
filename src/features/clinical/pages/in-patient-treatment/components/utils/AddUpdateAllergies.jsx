import { Collapse, Grid, MenuItem, Skeleton, TableCell, TableRow } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import MuiSelect from '../../../../../../components/form/MuiSelect';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import MuiSubmitBtn from '../../../../../../components/form/MuiSubmitBtn';
import MuiTable from '../../../../../../components/ui/MuiTable';
import NoData from '../../../../../../components/ui/NoData';
import { useDispatch, useSelector } from 'react-redux';
import { handleAllergies, handleClinicalReset } from 'src/features/clinical/config/ClinicalSlice';
import { GetClinicalAllergies } from 'src/features/clinical/config/ClinicalApi';
import { useLocation } from 'react-router-dom';

const AddUpdateAllergies = ({ open, loading, setLoading, setIsDraft }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { allergies, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const { control, handleSubmit } = useForm({
    defaultValues: {
      allergy_type: '',
      allergen: '',
      reaction: '',
    },
  });
  // console.log(allergies)

  useEffect(() => {
    if (allergies.length > 0) {
      return;
    }
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    // dispatch(handleClinicalReset());
    setLoading(true);
    dispatch(GetClinicalAllergies(aptId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
        }
      });
  }, []);

  const handleAdd = (data) => {
    setIsDraft(true);
    dispatch(
      handleAllergies({
        item: data,
        type: 'add',
      })
    );
  };

  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';

  return (
    <>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <Grid
          container
          spacing={2}
          marginTop
          marginBottom
          component="form"
          noValidate
          onSubmit={handleSubmit(handleAdd)}
        >
          <Grid item xs={12} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="allergy_type"
              label={t('allergy type')}
              required={true}
              control={control}
              rules={{
                required: false,
              }}
            >
              {allergytypeList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={12} md={3} xl={2}>
            <MuiSelect
              name="allergen"
              label={t('allergen')}
              disabled={disabledStatus}
              required={true}
              control={control}
              rules={{
                required: false,
              }}
            >
              {allergenList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="reaction"
              label={t('reaction')}
              required={true}
              control={control}
              rules={{
                required: false,
              }}
            >
              {reactList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSubmitBtn text="Add" disabled={disabledStatus} />
          </Grid>
          <Grid item xs={12}>
            {allergies?.length !== 0 ? (
              <MuiTable headlist={tableHead}>
                {allergies?.map((item, index) => (
                  <TableRow key={index + 1}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{item?.allergy_type}</TableCell>
                    <TableCell>{item?.allergen}</TableCell>
                    <TableCell>{item?.reaction}</TableCell>
                  </TableRow>
                ))}
              </MuiTable>
            ) : (
              <NoData value={t('allergies')} />
            )}
          </Grid>
        </Grid>
      </Collapse>
    </>
  );
};

export default AddUpdateAllergies;

const tableHead = ['SN', 'Allergy Type', 'Allergen', 'reaction'];

const allergytypeList = ['drug Allergy', 'dust Allergy', 'food Allergy', 'skin Allergy'];

const allergenList = [];
const reactList = ['miled', 'fatal', 'severe'];
