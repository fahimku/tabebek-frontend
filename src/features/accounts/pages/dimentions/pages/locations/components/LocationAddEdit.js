import { useEffect, useState } from 'react';
import { Autocomplete, Checkbox, Chip, FormControlLabel, Grid, TextField, Box } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDialog from 'src/components/form/MuiDialog';
import { useDispatch, useSelector } from 'react-redux';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import {
  AddLocation,
  GetAllLocationForSearch,
  GetAllLocationTree,
  UpdateLocation,
} from '../../../config/DimentionsApi';

import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const LocationAddEdit = ({ close, show, setShow, actionId, reload, mode, isCreate }) => {
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);

  const dispatch = useDispatch();

  const { locationTreeList, ProjectBusinessUnitsList, singleLocation, LocationList } = useSelector(
    (state) => state.DimentionsSlice
  );
  const { handleSubmit, Controller, control, reset, setValue, watch } = useForm({
    defaultValues: {
      parent_id: {
        id: -1,
        code: ' ',
        name: 'Parent-',
      },
      code: '',
      name: '',
      other_name: '',
      description: '',
      is_disable: false,
    },
  });
  const [selectedBranches, setSelectedBranches] = useState([]);
  const [bussinessUnits, setBussinessUnits] = useState([]);

  useEffect(() => {
    LocationList.length === 0 ? setBussinessUnits(logedinBusinessunitList) : null;
  });

  useEffect(() => {
    if (mode === 'Edit') {
      if (singleLocation?.business_units) {
        setBussinessUnits(singleLocation?.business_units);
        setSelectedBranches(singleLocation?.business_units.filter((e) => e.checkbox_status));
      }

      setValue('code', singleLocation?.code);
      setValue('name', singleLocation?.name);
      setValue('other_name', singleLocation?.other_name);

      setValue('is_disable', singleLocation?.is_disable);
      setValue('description', singleLocation?.description);

      // if (singleLocation?.parent_id === null && singleLocation?.parent_project_information === null) {
      if (singleLocation?.parent_id === null) {
        setValue('parent_id', {
          id: -1,
          code: ' ',
          name: 'Parent-',
        });
        return;
      }

      setValue('parent_id', singleLocation?.parent_location_information);
    }
  }, [singleLocation]);

  useEffect(() => {
    if (LocationList.length === 0) {
      dispatch(GetAllLocationForSearch());
    }
    console.log(actionId);
    console.log(LocationList.find((e) => e.id === actionId.id));

    let parent = LocationList.find((e) => e.id === actionId.id);
    setValue('parent_id', parent);
    if (mode === 'Child') {
      if (ProjectBusinessUnitsList.length !== 0) {
        setBussinessUnits(ProjectBusinessUnitsList);
        setSelectedBranches(ProjectBusinessUnitsList?.filter((e) => e.checkbox_status));
      }
    }
  }, [ProjectBusinessUnitsList]);
  const handleAddUpdateCategory = async (data) => {
    let bussinesUnits = selectedBranches?.map((e) => e.id);

    const body = {
      id: actionId?.id,
      obj: {
        code: data?.code,
        name: data?.name,
        other_name: data?.other_name,
        parent_id: data?.parent_id?.id === -1 ? '' : data?.parent_id?.id,
        is_disable: data?.is_disable,
        description: data?.description,
        business_units: bussinesUnits,
      },
    };
    if (mode === 'Edit') {
      dispatch(UpdateLocation(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            // dispatch(
            //   handleChartOffAccountsList({
            //     check: 'update',
            //     item: data.data,
            //   })
            // );

            dispatch(GetAllLocationTree());
            handleReset();
            reload();
            setShow(false);
          }
        });
    } else if (mode === 'Add') {
      dispatch(AddLocation(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            // dispatch(
            //   handleChartOffAccountsList({
            //     check: 'add',
            //     item: data.data,
            //   })
            // );
            dispatch(GetAllLocationTree());
            setShow(false);
            handleReset();
            reload();
          }
        });
      // }
    } else if (mode === 'Child') {
      const body = {
        obj: {
          code: data?.code,
          name: data?.name,
          other_name: data?.other_name,
          parent_id: actionId?.id,
          is_disable: data?.is_disable,
          description: data?.description,
          business_units: bussinesUnits,
        },
      };
      dispatch(AddLocation(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            // dispatch(
            //   handleChartOffAccountsList({
            //     check: 'add',
            //     item: data.data,
            //   })
            // );
            dispatch(GetAllLocationTree());
            setShow(false);
            handleReset();
            reload();
          }
        });
      // }
    }
  };

  const handleReset = () => {
    reset();
    setShow(false);
    close();
  };

  const parantChange = (newValue) => {
    setSelectedBranches([]);

    if (newValue.id === -1) {
      setBussinessUnits(logedinBusinessunitList);
      return;
    }

    if (!singleLocation?.id) {
      setBussinessUnits(newValue.business_units);
    }
  };

  useEffect(() => {
    setBussinessUnits(logedinBusinessunitList);
  }, [mode === 'Add']);

  return (
    <>
      <MuiDialog
        close={() => setShow(false)}
        open={show}
        title={mode === 'Edit' ? t('Update Location') : t('Add Location')}
        size="md"
      >
        <Grid
          container
          marginTop
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleAddUpdateCategory(data))}
        >
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="name"
              label={t('Location Name')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="other_name"
              label={t('Location Arabic')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              disabled={mode === 'Child' ? true : false}
              name="parent_id"
              label={t('Parent Location')}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              disableClearable={true}
              list={[
                {
                  id: -1,
                  code: ' ',
                  name: 'Parent-',
                },
                ...LocationList,
              ]}
              getOptionLabel={(option) => `${(option?.code && option?.code + '-') || ''}${option?.name || ''}`}
              changehandler={(event, newValue) => {
                parantChange(newValue);
              }}
              onOpen={() => {
                // if (LocationList?.length === 0) {
                dispatch(GetAllLocationForSearch());
                // }
              }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="code"
              label={t('Location Code')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiTextField
              multiline
              rows={3}
              name="description"
              label={t('Description')}
              isRequired={true}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Autocomplete
              multiple
              control={control}
              isRequired={true}
              // sx={insuranceStyle}
              limitTags={1}
              size="small"
              options={bussinessUnits}
              getOptionDisabled={(option) => option?.assign_status}
              disableCloseOnSelect={true}
              value={selectedBranches}
              onChange={(event, newValue) => {
                if (event.key === 'Backspace' && newValue.length < selectedBranches.length) {
                  event.preventDefault();
                  return;
                }
                setSelectedBranches(newValue);
              }}
              getOptionLabel={(option) => option?.name || bussinessUnits[0]?.name}
              renderTags={(tagValue, getTagProps) => {
                console.log({ getTagProps, tagValue });
                return tagValue?.slice(0, 2)?.map((option, index) => (
                  <Chip
                    sx={{
                      '.MuiChip-deleteIcon': {
                        display: option?.assign_status ? 'none' : 'block',
                      },
                    }}
                    {...getTagProps({ index })}
                    label={option.name}
                  />
                ));
              }}
              renderOption={(props, option, { selected }) => (
                <li {...props}>
                  <FormControlLabel label={option.name} control={<Checkbox size="sm" checked={selected} />} />
                </li>
              )}
              renderInput={(params) => <TextField focused {...params} label={t('Branch')} />}
            />
            <Box sx={{ mt: '.5rem' }}>
              <MuiCheckBox
                name="is_disable"
                label="Is Disabled"
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Box>
          </Grid>

          <Grid
            item
            xs={12}
            sx={{
              display: 'flex',
              justifyContent: 'flex-end',
            }}
          >
            <MuiSubmitBtn type="button" width="5.5rem" height="2.2rem" text="Cancel" onClick={() => setShow(false)} />
            <MuiSubmitBtn
              variant="contained"
              type="submit"
              width="5.5rem"
              height="2.2rem"
              text={mode === 'Edit' ? t('Update') : t('Add')}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default LocationAddEdit;
