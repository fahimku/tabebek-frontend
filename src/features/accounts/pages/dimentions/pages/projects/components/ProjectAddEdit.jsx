import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import { Autocomplete, Box, Checkbox, Chip, FormControlLabel, Grid, TextField } from '@mui/material';

// apis
import {
  AddProject,
  GetAllProjectForSearch,
  GetAllProjectTree,
  UpdateProject,
} from '../../../config/DimentionsApi';

// costom components
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const ProjectAddEdit = ({ close, show, setShow, actionId, reload, mode, isCreate }) => {
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const dispatch = useDispatch();

  const { ProjectTreeList, businessUnitsList, singleProject, ProjectList } = useSelector(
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
    console.log('israil')
    ProjectList.length === 0 ? setBussinessUnits(logedinBusinessunitList) : null;
  });

  useEffect(() => {
    setBussinessUnits(logedinBusinessunitList);
    setValue('parent_id', {
      id: -1,
      code: ' ',
      name: 'Parent-',
    });
  }, [mode === 'Add']);

  useEffect(() => {
    dispatch(GetAllProjectForSearch());
    if (mode === 'Edit') {
      if (singleProject?.business_units) {
        setBussinessUnits(singleProject?.business_units);
        setSelectedBranches(singleProject?.business_units.filter((e) => e.checkbox_status));
        // console.log('singleProject1', singleProject?.business_units.map((e) => e.checkbox_status));
      }

      setValue('code', singleProject?.code);
      setValue('name', singleProject?.name);
      setValue('other_name', singleProject?.other_name);

      setValue('is_disable', singleProject?.is_disable);
      setValue('description', singleProject?.description);

      // if (singleProject?.parent_id === null && singleProject?.parent_project_information === null) {
      if (singleProject?.parent_id === null) {
        setValue('parent_id', {
          id: -1,
          code: ' ',
          name: 'Parent-',
        });
        return;
      }
      setValue('parent_id', singleProject?.parent_project_information);
    }
  }, [singleProject]);

  useEffect(() => {
    if (ProjectList.length === 0) {
      dispatch(GetAllProjectForSearch());
    }
    // setValue('businessUnitsList', ProjectList);
    let parent = ProjectList.find((e) => e.id === actionId.id);
    setValue('parent_id', parent);

    if (mode === 'Child') {
      if (businessUnitsList && businessUnitsList.length !== 0) {
        setBussinessUni - ts(businessUnitsList);
        setSelectedBranches(businessUnitsList?.filter((e) => e.checkbox_status));
      }
    }
  }, [businessUnitsList]);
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
      console.log('body', data);
      dispatch(UpdateProject(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            // dispatch(
            //   handleChartOffAccountsList({
            //     check: 'update',
            //     item: data.data,
            //   })
            // );

            dispatch(GetAllProjectTree());
            handleReset();
            reload();
            setShow(false);
          }
          0;
        });
    } else if (mode === 'Add') {
      // body?.obj?.parent_id === -1 ? '' : body?.obj?.parent_id;
      dispatch(AddProject(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            // dispatch(
            //   handleChartOffAccountsList({
            //     check: 'add',
            //     item: data.data,
            //   })
            // );
            dispatch(GetAllProjectTree());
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
      dispatch(AddProject(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            // dispatch(
            //   handleChartOffAccountsList({
            //     check: 'add',
            //     item: data.data,
            //   })
            // );
            dispatch(GetAllProjectTree());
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

    if (!singleProject?.id) {
      setBussinessUnits(newValue.business_units);
    }
  };

  return (
    <>
      <MuiDialog
        close={() => setShow(false)}
        open={show}
        title={mode === 'Edit' ? t('Update Project') : t('Add Project')}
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
              label={t('Project Name')}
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
              label={t('Project Arabic')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <MuiTextField
              name="code"
              label={t('Project Code')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              name="parent_id"
              disabled={mode === 'Child' ? true : false}
              label={t('Parent Project')}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              disableClearable={true}
              list={[
                {
                  id: -1,
                  code: ' ',
                  name: 'Parent-',
                },
                ...ProjectList,
              ]}
              getOptionLabel={(option) => `${(option?.code && option?.code + '-') || ''}${option?.name || ''}`}
              changehandler={(newValue) => {
                parantChange(newValue);
              }}
              onOpen={() => {
                // if (ProjectList?.length === 0) {
                dispatch(GetAllProjectForSearch());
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
              name="description"
              multiline={true}
              rows={3}
              label={t('Description')}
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

export default ProjectAddEdit;
