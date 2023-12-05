import { useState, useEffect } from 'react';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { Grid } from '@mui/material';

// apis
import {
  AddDepartment,
  GetAddChildDetailsDepartment,
  GetAllDepartmentForSearch,
  GetAllDepartmentTree,
  UpdateDepartment,
  ViewSingleForEditDepartment,
} from '../../../config/DimentionsApi';

// custom imports
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import DepartmentSelectTable from './DepartmentSelectTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const DepartmentAddEdit = ({ show, setShow, actionId, reload, mode }) => {
  const dispatch = useDispatch();

  const { DepartmentList } = useSelector((state) => state.DimentionsSlice);
  const { handleSubmit, control, setValue } = useForm({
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
  const [parent, setParent] = useState('');
  const [formFields, setFormFields] = useState([
    {
      id: 1,
      business_unit_id: null,
      speciality: [],
      speciality_name: [],
      practitionerList: [],
      practitioner: [],
    },
  ]);
  useEffect(() => {
    if (actionId?.id) {
      dispatch(ViewSingleForEditDepartment(actionId))
        .unwrap()
        .then(({ data }) => {
          if (mode === 'Edit') {
            setValue('code', data.data?.code);
            setValue('name', data.data?.name);
            setValue('other_name', data.data?.other_name);
            setValue('is_disable', data.data?.is_disable);
            setValue('description', data.data?.description);
            if (data?.data?.parent_id === null) {
              setValue('parent_id', {
                id: -1,
                code: ' ',
                name: 'Parent-',
              });
            } else {
              setValue('parent_id', data?.data?.parent_department_information);
            }
            setFormFields([]);

            data?.data?.business_units.map((item, index) => {
              const speciality = item?.speciality?.map((specialityItem) => specialityItem);

              const specialityName = speciality?.filter((specialityItem) => specialityItem.checkbox_status === true);

              const practitionerList = speciality
                .filter((specialityItem) => specialityItem !== undefined) // Filter out null values
                .flatMap((specialityItem) => specialityItem.practitioner);

              const filteredPractitionerList = practitionerList.filter((item) => item !== undefined);

              const practitionerName = practitionerList?.filter((item) => item?.checkbox_status === true);

              const newFormField = {
                id: index + 1,
                business_unit_id: item,
                speciality: speciality,
                speciality_name: specialityName,
                practitionerList: filteredPractitionerList,
                practitioner: practitionerName,
              };

              setFormFields((prevFormFields) => [...prevFormFields, newFormField]);
            });
          } else if (mode === 'Child') {
            dispatch(GetAllDepartmentForSearch())
              .unwrap()
              .then(({ data }) => {
                if (data.success) {
                  let deptObj = data?.data.find((data) => data.id === actionId.id);
                  dispatch(GetAddChildDetailsDepartment(deptObj));
                  setValue('parent_id', deptObj);
                }
              });
          }
        });
    }
  }, [actionId]);

  const handleAddUpdateCategory = async (data) => {
    const result = {
      business_units: formFields.map((item) => {
        return {
          business_unit_id: item?.business_unit_id?.id,
          specialities: item.speciality_name.map((sp) => {
            return {
              speciality_id: sp.id,
              staff_id: item.practitioner.map((e) => e.id).join(','),
            };
          }),
        };
      }),
    };
    const body = {
      id: actionId?.id,
      obj: {
        code: data?.code,
        name: data?.name,
        other_name: data?.other_name,
        parent_id: data?.parent_id?.id === -1 ? '' : data?.parent_id?.id,
        is_disable: data?.is_disable,
        description: data?.description,
        ...result,
      },
    };

    if (mode === 'Edit') {
      dispatch(UpdateDepartment(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(GetAllDepartmentTree());
            reload();
            setShow(false);
          }
        });
    } else if (mode === 'Add') {
      dispatch(AddDepartment(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(GetAllDepartmentTree());
            setShow(false);
            reload();
          }
        });
    } else if (mode === 'Child') {
      const body = {
        obj: {
          code: data?.code,
          name: data?.name,
          other_name: data?.other_name,
          parent_id: actionId?.id,
          is_disable: data?.is_disable,
          description: data?.description,
          ...result,
        },
      };
      dispatch(AddDepartment(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(GetAllDepartmentTree());
            setShow(false);
            reload();
          }
        });
    }
  };

  const parantChange = (newValue) => {
    dispatch(GetAddChildDetailsDepartment(newValue));
    setParent(newValue);
  };

  return (
    <>
      <MuiDialog
        close={() => setShow(false)}
        open={show}
        title={mode === 'Edit' ? t('Update Department') : t('Add Department')}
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
              label={t('Department Name')}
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
              label={t('Department Arabic')}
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
              label={t('Parent Department')}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              disableClearable={true}
              list={[
                {
                  id: -1,
                  code: ' ',
                  name: 'Parent-',
                },
                ...DepartmentList,
              ]}
              getOptionLabel={(option) => `${(option?.code && option?.code + '-') || ''}${option?.name || ''}`}
              changehandler={(newValue) => {
                parantChange(newValue);
              }}
              onOpen={() => {
                dispatch(GetAllDepartmentForSearch());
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
              label={t('Department Code')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>

          <DepartmentSelectTable parent={parent} mode={mode} setFormFields={setFormFields} formFields={formFields} />
          <Grid item xs={12} md={12}>
            <MuiTextField
              name="description"
              label={t('Description')}
              control={control}
              multiline={true}
              rows={3}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <MuiCheckBox
              name="is_disable"
              label="Is Disabled"
              control={control}
              rules={{
                required: false,
              }}
            />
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

export default DepartmentAddEdit;
