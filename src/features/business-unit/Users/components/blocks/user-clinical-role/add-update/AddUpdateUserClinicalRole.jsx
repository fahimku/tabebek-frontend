import React, { useEffect, useRef, useState } from 'react';
import { Autocomplete, Checkbox, Chip, FormControlLabel, Grid, TextField, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import {
  AddUserClinicalRole,
  BusinessUnitChildWarehouse,
  GetBusinessUnit,
  GetSpecSubspeciality,
  GetUserPermissions,
  GetUserRoom,
  UpdateUserClinicalRole,
} from 'src/features/business-unit/Users/config/UsersApi';
import { useParams } from 'react-router-dom';
import {
  handleClinicalActivityLogs,
  handleClinicalRole,
  handleSelectedRolePackages,
  handleSelectedRoleServices,
  SetRoleShowForm,
  storeClinicalRoleOld,
} from 'src/features/business-unit/Users/config/UsersSlice';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { HeadTitle, TitleWrapper, backIconStyle, insuranceStyle } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import i18n from 'src/i18n/i18n';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import UserClinicalPermissions from './user-clinical-permissions/UserClinicalPermissions';
import { GetApptServiceType, GetApptStatus } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';
import MultiSelectDropDown from 'src/components/ui/MuiMultiSelect';
import { GetLogedinBusinessUnits } from 'src/features/header/config/HeaderApi';

const AddUpdateUserClinicalRole = () => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { id } = useParams();
  const { apptServiceTypeList, apptStatusList } = useSelector((state) => state.AddUpdateApptSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: null,
      speciality_id: null,
      sub_speciality_id: null,
      allow_service: false,
      allow_package: false,
      allow_appointment_status: '',
      allow_service_type: '',
    },
  });
  const {
    singleUserData,
    businessUnitList,
    userSpecialitiesList,
    userSubSpecialitiesList,
    selectedUserSpecialities,
    selectedUserSubSpecialities,
    userPermissionsList,
    userRoomList,
    singleClinicalRole,
    selectedRoleServices,
    clinical_activity_log,
    clinicalRoleOld,
    selectedRolePackages,
  } = useSelector((state) => state.UsersSlice);

  const [selectedStatus, setSelectedStatus] = useState([]);
  const [selectedServiceType, setSelectedServiceType] = useState([]);

  useEffect(() => {
    dispatch(
      handleClinicalActivityLogs({
        check: '',
      })
    );
  }, []);
  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    if (singleClinicalRole?.id) {
      dispatch(GetApptServiceType('Service Type'));
      dispatch(GetApptStatus('Appointment Listing in Patient'));
      dispatch(storeClinicalRoleOld(singleClinicalRole));
      setValue('business_unit_id', singleClinicalRole?.business_unit_id);
      setValue('permission_id', singleClinicalRole?.permission_id);
      setValue('room_id', singleClinicalRole?.room_information);
      setValue('default_status', singleClinicalRole?.default_status);
      setValue('allow_service', singleClinicalRole?.allow_service);
      setValue('allow_package', singleClinicalRole?.allow_package);
      setValue('allow_appointment_status', singleClinicalRole?.allow_appointment_status);
      setValue('allow_service_type', singleClinicalRole?.allow_service_type);
      const idArraysStatus = watch('allow_appointment_status')?.split(',')?.map(Number);
      const filteredItemsStatus = apptStatusList.filter((item) => idArraysStatus?.includes(item.id));
      const idArraysServiceType = watch('allow_service_type')?.split(',')?.map(Number);
      const filteredItemServiceType = apptServiceTypeList.filter((item) => idArraysServiceType?.includes(item.id));
      console.log(filteredItemsStatus, filteredItemsStatus);
      setSelectedStatus(filteredItemsStatus);
      setSelectedServiceType(filteredItemServiceType);
      var arr1 = [];
      var arr2 = [];
      var arr3 = [];
      singleClinicalRole?.speciality_information?.map((item) => {
        if (item?.checkbox_status) {
          arr1.push(item);
          item?.sub_specialities?.map((subItem) => {
            arr3.push(subItem);
            if (subItem?.checkbox_status) {
              arr2.push(subItem);
            }
          });
        }
      });

      dispatch(
        handleClinicalRole({
          check: 'roleBU',
          value: singleClinicalRole?.business_unit_id,
        })
      );

      dispatch(
        handleClinicalRole({
          check: 'userspList',
          value: singleClinicalRole?.speciality_information,
        })
      );
      dispatch(
        handleClinicalRole({
          check: 'usersubspList',
          value: arr3,
        })
      );

      dispatch(
        handleClinicalRole({
          check: 'usersp',
          value: arr1,
        })
      );
      dispatch(
        handleClinicalRole({
          check: 'usersubsp',
          value: arr2,
        })
      );

      dispatch(
        handleSelectedRoleServices({
          check: 'updateList',
          newList: singleClinicalRole?.service_permission,
        })
      );
      dispatch(
        handleSelectedRolePackages({
          check: 'updateList',
          newList: singleClinicalRole?.package_permission,
        })
      );
    }
  }, []);

  const handleBU = (newValue) => {
    dispatch(
      handleClinicalRole({
        check: 'roleBU',
        value: newValue,
      })
    );

    dispatch(
      GetSpecSubspeciality({
        user_id: singleUserData?.id || id,
        business_unit_id: newValue?.id,
      })
    );
  };

  const handleUserSpeciality = (newValue) => {
    dispatch(
      handleClinicalRole({
        check: 'usersp',
        value: newValue,
      })
    );
  };

  const handleUserSubSpeciality = (newValue) => {
    dispatch(
      handleClinicalRole({
        check: 'usersubsp',
        value: newValue,
      })
    );
  };

  const handleCancel = () => {
    dispatch(SetRoleShowForm(false));
    dispatch(
      handleClinicalRole({
        check: 'reset',
      })
    );
  };

  const handleGoBack = () => {
    dispatch(
      handleClinicalRole({
        check: 'reset',
      })
    );
    dispatch(SetRoleShowForm(false));
  };

  const handleAddClinicalRole = () => {
    var serviceArr = [];
    var packageArr = [];
    var sp1 = [];
    selectedRoleServices?.map((item) => {
      var newArr1 = [];
      var newArr2 = [];
      var classificationId = null;
      selectedUserSpecialities?.map((i) => {
        if (i?.classification?.parent_classifiction_id === item?.classification_id) {
          classificationId = i?.classification?.id;
          newArr1.push(i?.id);
          i?.sub_specialities?.map((subi) => {
            if (selectedUserSubSpecialities.indexOf(subi) > -1) {
              newArr2.push(subi?.id);
            }
          });
        }
      });
      serviceArr.push({
        id: item?.id || item?.service_id, // empty on add
        classification_id: classificationId,
        parent_classification_id: item?.classification_id,
        sub_classification_id: item?.sub_classification_id,
        speciality_id: newArr1?.toString(),
        sub_speciality_id: newArr2?.toString(),
        price: item?.price,
        discount: item?.discount,
        max_discount_amount: item?.max_discount_amount,
        discount_amount: item?.discount_amount,
        net_amount: item?.net_amount,
        discount_type: '',
      });
    });
    console.log(selectedRolePackages);

    selectedRolePackages?.map((item) => {
      var newArr1 = [];
      var newArr2 = [];
      var classificationId = null;
      var pClassificationId = item?.classification_id;
      selectedUserSpecialities?.map((i) => {
        if (i?.classification?.parent_classifiction_id === item?.classification_id) {
          classificationId = i?.classification?.id;
          newArr1.push(i?.id);
          i?.sub_specialities?.map((subi) => {
            if (selectedUserSubSpecialities.indexOf(subi) > -1) {
              newArr2.push(subi?.id);
            }
          });
        }
      });

      var newArr = [];
      item?.services?.map((item) => {
        console.log(item);
        newArr.push({
          id: item?.id,
          service_id: item?.service_id || item?.service_information?.service_id,
          classification_id: classificationId,
          parent_classification_id: pClassificationId,
          price: item?.price,
          quantity: item?.quantity,
          discount: item?.discount,
          discount_amount: item?.discount_amount,
          max_discount_amount: item?.max_discount_amount,
          net_amount: item?.net_amount,
          quantity: item?.quantity || item?.quantity,
          discount_type: '',
        });
      });

      packageArr.push({
        id: singleClinicalRole?.id && item?.package_id ? item?.package_id : item?.id, // empty on add
        classification_id: classificationId,
        parent_classification_id: pClassificationId,
        sub_classification_id: item?.sub_classification_id,
        speciality_id: newArr1?.toString(),
        sub_speciality_id: newArr2?.toString(),
        price: item?.price,
        start_date: item?.start_date,
        end_date: item?.end_date,
        services: newArr,
      });
    });

    selectedUserSpecialities?.map((item) => {
      var newArray = item?.sub_specialities.filter((e) => (selectedUserSubSpecialities.indexOf(e) > -1 ? true : false));
      sp1.push({
        speciality_id: item?.id,
        sub_speciality_id: newArray?.map((obj) => obj.id),
      });
    });

    const body = {
      id: singleClinicalRole?.id,
      clinicObj: {
        user_id: singleUserData?.id || id,
        default_status: watch('default_status'),
        business_unit_id: watch('business_unit_id'),
        speciality_list: sp1,
        permission_id: watch('permission_id') || {},
        room_id: watch('room_id') || {},
        room_id: watch('room_id')?.id || {},
        allow_service: watch('allow_service'),
        allow_package: watch('allow_package'),
        allow_appointment_status: watch('allow_appointment_status') || '',
        allow_service_type: watch('allow_service_type') || '',
        service_permission: serviceArr,
        package_permission: packageArr,
      },
    };

    dispatch(AddUserClinicalRole(body.clinicObj))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          handleReset();
          dispatch(GetLogedinBusinessUnits(userData?.id));
        }
      });
  };

  const handleUpdateClinicalRole = () => {
    var serviceArr = [];
    var packageArr = [];
    var sp1 = [];
    selectedRoleServices?.map((item) => {
      var newArr1 = [];
      var newArr2 = [];
      var classificationId = null;
      selectedUserSpecialities?.map((i) => {
        if (i?.classification?.parent_classifiction_id === item?.classification_id) {
          classificationId = i?.classification?.id;
          newArr1.push(i?.id);
          i?.sub_specialities?.map((subi) => {
            if (selectedUserSubSpecialities.indexOf(subi) > -1) {
              newArr2.push(subi?.id);
            }
          });
        }
      });
      serviceArr.push({
        id: item?.id || item?.service_id, // empty on add
        classification_id: classificationId,
        parent_classification_id: item?.classification_id,
        sub_classification_id: item?.sub_classification_id,
        speciality_id: newArr1?.toString(),
        sub_speciality_id: newArr2?.toString(),
        price: item?.price,
        discount: item?.discount,
        max_discount_amount: item?.max_discount_amount,
        discount_amount: item?.discount_amount,
        net_amount: item?.net_amount,
        discount_type: '',
      });
    });

    selectedRolePackages?.map((item) => {
      var newArr1 = [];
      var newArr2 = [];
      var classificationId = null;
      var pClassificationId = item?.classification_id;
      selectedUserSpecialities?.map((i) => {
        if (i?.classification?.parent_classifiction_id === item?.classification_id) {
          classificationId = i?.classification?.id;
          newArr1.push(i?.id);
          i?.sub_specialities?.map((subi) => {
            if (selectedUserSubSpecialities.indexOf(subi) > -1) {
              newArr2.push(subi?.id);
            }
          });
        }
      });

      var newArr = [];
      item?.services?.map((item) => {
        newArr.push({
          id: item?.service_information?.id || item?.id || '',
          service_id: item?.service_id || item?.service_information?.service_id,
          classification_id: classificationId,
          parent_classification_id: pClassificationId,
          price: item?.price,
          quantity: item?.quantity,
          discount: item?.discount,
          discount_amount: item?.discount_amount,
          max_discount_amount: item?.max_discount_amount,
          net_amount: item?.net_amount,
          quantity: item?.quantity || item?.quantity,
          discount_type: '',
        });
      });

      packageArr.push({
        id: singleClinicalRole?.id && item?.package_id ? item?.package_id : item?.id, // empty on add
        classification_id: classificationId,
        parent_classification_id: pClassificationId,
        sub_classification_id: item?.sub_classification_id,
        speciality_id: newArr1?.toString(),
        sub_speciality_id: newArr2?.toString(),
        price: item?.price,
        start_date: item?.start_date,
        end_date: item?.end_date,
        services: newArr,
      });
    });

    selectedUserSpecialities?.map((item) => {
      var newArray = item?.sub_specialities.filter((e) => (selectedUserSubSpecialities.indexOf(e) > -1 ? true : false));
      sp1.push({
        speciality_id: item?.id,
        sub_speciality_id: newArray?.map((obj) => obj.id),
      });
    });

    const body = {
      id: singleClinicalRole?.id,
      clinicObj: {
        user_id: singleUserData?.id || id,
        default_status: watch('default_status'),
        business_unit_id: watch('business_unit_id'),
        speciality_list: sp1,
        permission_id: watch('permission_id') || {},
        room_id: watch('room_id') || {},
        allow_service: watch('allow_service'),
        allow_package: watch('allow_package'),
        service_permission: serviceArr,
        package_permission: packageArr,
        allow_appointment_status: watch('allow_appointment_status') || '',
        allow_service_type: watch('allow_service_type') || '',
        comment: '',
        activity_log: clinical_activity_log,
      },
    };

    dispatch(UpdateUserClinicalRole(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          handleReset();
          dispatch(
            handleClinicalActivityLogs({
              check: '',
            })
          );
          dispatch(GetLogedinBusinessUnits(userData?.id));
        }
      });
  };

  const handleReset = () => {
    reset();
    dispatch(
      handleClinicalRole({
        check: 'reset',
      })
    );
    dispatch(SetRoleShowForm(false));
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        component="form"
        noValidate
        // onSubmit={handleSubmit(handleAddClinicalRole)}
      >
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <Typography component="span" sx={backIconStyle} onClick={() => handleGoBack()}>
                {i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}
              </Typography>
              {singleClinicalRole?.id ? t('Update Role') : t('Add Role')}
            </HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} lg={4}>
          <MuiAutoComplete
            label={t('Business Unit')}
            name="business_unit_id"
            isRequired={true}
            disableClearable={true}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            list={businessUnitList}
            getOptionLabel={(option) => option.name || ''}
            changehandler={(newValue) => {
              handleBU(newValue);
              setValue('room_id', '');
              dispatch(
                handleClinicalActivityLogs({
                  check: 'addUpdate',
                  id: `Business Unit`,
                  newLog: newValue?.name,
                  updatedBy: userData?.name,
                  prevValue: clinicalRoleOld?.business_unit_id?.name,
                })
              );
            }}
            onOpen={() => {
              dispatch(GetBusinessUnit());
            }}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} lg={4}>
          <Autocomplete
            multiple
            sx={insuranceStyle}
            limitTags={1}
            size="small"
            disableCloseOnSelect
            options={userSpecialitiesList}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            value={selectedUserSpecialities}
            onChange={(_, newValue) => {
              handleUserSpeciality(newValue);
              console.log('newValue', newValue);
              dispatch(
                handleClinicalActivityLogs({
                  check: 'addUpdate',
                  id: `Speciality`,
                  newLog: newValue
                    .map((v) => {
                      return v.speciality_name;
                    })
                    .toString(),
                  updatedBy: userData?.name,
                  prevValue: clinicalRoleOld?.speciality_information
                    .map((v) => {
                      return v.speciality_name;
                    })
                    .toString(),
                })
              );
            }}
            getOptionLabel={(option) => option?.speciality_name || ''}
            renderTags={(tagValue, getTagProps) =>
              tagValue?.map((option, index) => (
                <Chip
                  {...getTagProps({ index })}
                  sx={{
                    display: index > 1 ? 'none' : '',
                  }}
                  label={option?.speciality_name}
                />
              ))
            }
            renderOption={(props, option, { selected }) => (
              <li {...props}>
                <FormControlLabel label={option?.speciality_name} control={<Checkbox size="sm" checked={selected} />} />
              </li>
            )}
            renderInput={(params) => (
              <TextField focused {...params} label={t('speciality')} placeholder="Choose multiple.." />
            )}
          />
        </Grid>
        <Grid item xs={12} lg={4}>
          <Autocomplete
            multiple
            sx={insuranceStyle}
            limitTags={1}
            size="small"
            disableCloseOnSelect
            options={userSubSpecialitiesList}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            value={selectedUserSubSpecialities}
            onChange={(_, newValue) => {
              handleUserSubSpeciality(newValue);
              const subSpOldArr = [];
              clinicalRoleOld?.speciality_information
                .map((v) => {
                  v.sub_specialities.map(({ name }) => {
                    subSpOldArr.push(name);
                  });
                })
                .toString(),
                dispatch(
                  handleClinicalActivityLogs({
                    check: 'addUpdate',
                    id: `Sub Speciality`,
                    newLog: newValue
                      .map((v) => {
                        return v.name;
                      })
                      .toString(),
                    updatedBy: userData?.name,
                    prevValue: subSpOldArr.toString(),
                  })
                );
            }}
            getOptionLabel={(option) => option?.name || userSubSpecialitiesList[0]?.name}
            renderTags={(tagValue, getTagProps) =>
              tagValue?.map((option, index) => (
                <Chip
                  {...getTagProps({ index })}
                  sx={{
                    display: index > 1 ? 'none' : '',
                  }}
                  label={option?.name}
                />
              ))
            }
            renderOption={(props, option, { selected }) => (
              <li {...props}>
                <FormControlLabel label={option?.name} control={<Checkbox size="sm" checked={selected} />} />
              </li>
            )}
            renderInput={(params) => (
              <TextField focused {...params} label={t('Sub Speciality')} placeholder="Choose multiple.." />
            )}
          />
        </Grid>
        <Grid item xs={12} lg={4}>
          <MuiAutoComplete
            label={t('permissions')}
            name="permission_id"
            disableClearable={true}
            list={userPermissionsList}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option) => option?.title || ''}
            changehandler={(v) => {
              dispatch(
                handleClinicalActivityLogs({
                  check: 'addUpdate',
                  id: `Permissions`,
                  newLog: v.title,
                  updatedBy: userData?.name,
                  prevValue: clinicalRoleOld?.permission_id?.title,
                })
              );
            }}
            onOpen={() => {
              if (singleUserData?.id || id) {
                dispatch(GetUserPermissions(singleUserData?.id || id));
              }
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} lg={4}>
          <MuiAutoComplete
            label={t('Room / Warehouse')}
            name="room_id"
            disableClearable={true}
            list={userRoomList}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            changehandler={(v) => {
              dispatch(
                handleClinicalActivityLogs({
                  check: 'addUpdate',
                  id: `Room`,
                  newLog: v.title,
                  updatedBy: userData?.name,
                  prevValue: clinicalRoleOld?.room_id?.title,
                })
              );
            }}
            getOptionLabel={(option) => (option?.code && option?.name ? option?.code + ' - ' + option?.name : '')}
            onOpen={() => {
              if (singleUserData?.id || id) {
                dispatch(BusinessUnitChildWarehouse(watch('business_unit_id')?.id));
              }
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} lg={4}>
          <MultiSelectDropDown
            name="allow_appointment_status"
            label={t('Appt. Status')}
            hideAfter={3}
            options={apptStatusList && apptStatusList?.length > 0 ? apptStatusList?.map(({ name }) => name) : []}
            selected={selectedStatus.map(({ name }) => name || '') || []}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option) => option || ''}
            control={control}
            onOpen={() => {
              if (!id) {
                dispatch(GetApptStatus('Appointment Listing in Patient'));
              }
            }}
            setSelected={(value) => {
              const updateStatus = apptStatusList.filter((appt) => value?.includes(appt.name));
              setSelectedStatus(updateStatus);
              setValue('allow_appointment_status', updateStatus?.map((item) => item.id).join(','));
            }}
            optionLabel={'name'}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} lg={4}>
          <MultiSelectDropDown
            name="allow_service_type"
            label={t('Service Type')}
            placeholder="Choose multiple"
            hideAfter={3}
            options={
              apptServiceTypeList && apptServiceTypeList?.length > 0 ? apptServiceTypeList?.map(({ name }) => name) : []
            }
            selected={selectedServiceType.map(({ name }) => name || '') || []}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option) => option || ''}
            control={control}
            onOpen={() => {
              if (!id) {
                dispatch(GetApptServiceType('Service Type'));
              }
            }}
            setSelected={(value) => {
              const updateStatus = apptServiceTypeList.filter((appt) => value?.includes(appt.name));
              setSelectedServiceType(updateStatus);
              setValue('allow_service_type', updateStatus?.map((item) => item.id)?.join(','));
            }}
            optionLabel={'name'}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="default_status"
            label={t('Default Login')}
            control={control}
            changehandler={(e) => {
              dispatch(
                handleClinicalActivityLogs({
                  check: 'addUpdate',
                  id: `Default Login`,
                  newLog: e.target.checked ? `active` : 'inactive',
                  updatedBy: userData?.name,
                  prevValue: clinicalRoleOld?.default_status ? `active` : 'inactive',
                })
              );
            }}
            rules={{
              required: false,
            }}
          />
          <br />
          <MuiCheckBox
            name="allow_service"
            label={t('Allow Cash services?')}
            control={control}
            changehandler={(e) => {
              dispatch(
                handleClinicalActivityLogs({
                  check: 'addUpdate',
                  id: `Allow Cash services?`,
                  newLog: e.target.checked ? `active` : 'inactive',
                  updatedBy: userData?.name,
                  prevValue: clinicalRoleOld?.allow_service ? `active` : 'inactive',
                })
              );
            }}
            rules={{
              required: false,
            }}
          />
          <br />
          <MuiCheckBox
            name="allow_package"
            changehandler={(e) => {
              dispatch(
                handleClinicalActivityLogs({
                  check: 'addUpdate',
                  id: `Allow Cash packages?`,
                  newLog: e.target.checked ? `active` : 'inactive',
                  updatedBy: userData?.name,
                  prevValue: clinicalRoleOld?.allow_package ? `active` : 'inactive',
                })
              );
            }}
            label={t('Allow Cash packages?')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <UserClinicalPermissions />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn type="button" text={t('Cancel')} onClick={() => handleCancel()} />
          {singleClinicalRole?.id ? (
            <MuiSubmitBtn
              variant="contained"
              type="button"
              text={t('update')}
              onClick={() => handleUpdateClinicalRole()}
            />
          ) : (
            <MuiSubmitBtn variant="contained" type="button" text={t('save')} onClick={() => handleAddClinicalRole()} />
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateUserClinicalRole;

const appointmentServiceTypeList = [
  'Calendar Day View',
  'Calendar Week View',
  'Calendar List View',
  'Appointment List',
  ',Clinical List',
];
