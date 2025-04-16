import React, { useEffect, useRef, useState } from 'react';
import { Box, Grid, IconButton, InputAdornment, MenuItem, Paper, Popper, Stack, TextField, Typography } from '@mui/material';
import FlipCameraAndroidIcon from '@mui/icons-material/FlipCameraAndroid';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import {
  AddUser,
  GetAllUsers,
  GetAllowedPayableAccount,
  GetConsultationCharge,
  GetSingleUser,
  GetUserRoles,
  RemoveUserImage,
  UpdateUser,
  UserImage,
  UserSignatureImage,
  UserStampImage,
} from '../config/UsersApi';
import { UserCloneStatus, handleUserImage, handleUserInfoActivityLogs, storeUserInfoOld } from '../config/UsersSlice';
import MuiCheckBox from '../../../../components/form/MuiCheckBox';
import MuiTextField from '../../../../components/form/MuiTextField';
import MuiAutoComplete from '../../../../components/form/MuiAutoComplete';
import UploadLogo from '../../../../components/ui/UploadLogo';
import MuiSelect from '../../../../components/form/MuiSelect';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import { HeadTitle, TitleWrapper } from '../../../../services/shared/sharedStyle';
import { LogoDiv } from '../../styles';
import { country_list } from '../../../../services/shared/SharedObjects';
import { toast } from 'react-toastify';
// import { logoDiv } from '../../../comapny-profile/profile.style';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import ReactCountryFlag from 'react-country-flag';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import DatePicker from 'react-datepicker';
import moment from 'moment';
import { MuiPhoneNumberField } from 'src/components/form/MuiPhoneNumberField';

const UserInfo = ({ newtStep }) => {
  const dataFetchedRef = useRef();
  const { handleSubmit, control, reset, register, setValue, watch, formState: { errors } } = useForm({
    defaultValues: {
      name: "",
      allowed_payable_accounts: null,
      consultation_charge: '',
      gender: '',
      password: '',
      contractual_hour: '',
      country_id: { code: 'SA', label: 'Saudi Arabia', phone: '966', value: 191 },
      role_id: null,
      joining_date: '',
      employment_type: '',
      contract_type: '',
      dob: '',
      contract_end_date: '',
      line_manager: '',
      personal_email: '',
      maximum_discount_percentage: '',
    },
    mode: "onChange"
  });
  const { id } = useParams();
  const dispatch = useDispatch();
  const {
    allowedPayableAccountList,
    userInfoOld,
    user_info_activity_log,
    consultationChargeList,
    userRolesList,
    isClone,
    singleUserData,
    allusersList,
  } = useSelector((state) => state.UsersSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const [showPassword, setShowPassword] = useState(true);
  const [anchorEl, setAnchorEl] = useState(null);
  // const [userImage, setUserImage] = useState(null);
  const [userImageObj, setUserImageObj] = useState(null);
  // const [stampImage, setStampImage] = useState(null);
  const [stampImageObj, setStampImageObj] = useState(null);
  // const [signatureImage, setSignatureImage] = useState(null);
  const [signatureImageObj, setSignatureImageObj] = useState(null);

  const [actionId, setActionId] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  console.log({ password: watch("password") })

  useEffect(() => {
    if (isClone || id || singleUserData?.id) {
      dispatch(GetSingleUser(isClone || id || singleUserData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          // console.log(data);
          // setUserImageObj(data?.image);
          // setStampImageObj(data?.stamp);
          // setSignatureImageObj(data?.signature);
          dispatch(storeUserInfoOld(data));
          const isCode = country_list?.find((i) => i?.value == data?.country_id?.value);
          setValue('name', data?.name);
          setValue('other_name', data?.other_name);
          setValue('phone', data?.phone || '');
          setValue('email', data?.email);
          setValue('contractual_hour', data?.contractual_hour);
          setValue('gender', data?.gender);
          setValue('national_id', data?.national_id);
          setValue('maximum_discount_percentage', data?.maximum_discount_percentage);
          setValue('send_welcome_email', data?.send_welcome_email);
          setValue('employee_id', data?.employee_id);
          setValue('qualification', data?.qualification);
          setValue('position', data?.position);
          setValue('registration_no', data?.registration_no);
          setValue('license_no', data?.license_no);
          setValue('emergency_contact_person', data?.emergency_contact_person);
          setValue('emergency_mobile_no', data?.emergency_mobile_no);
          // setValue('inactive_user', data?.inactive_user === 'Active' ? false : true);
          setValue('address', data?.address);
          setValue('country_id', isCode);
          setValue('role_id', data?.role_id?.id ? data?.role_id : null);
          setValue('consultation_charge', data?.consultation_charge);
          setValue('allowed_payable_accounts', data?.allowed_payable_accounts);
          setValue('joining_date', data?.joining_date || '');
          setValue('employment_type', data?.employment_type || '');
          setValue('contract_type', data?.contract_type || '');
          setValue('dob', data?.dob || '');
          setValue('contract_end_date', data?.contract_end_date || '');
          setValue('personal_email', data?.personal_email || '');
          var filterOne = allusersList?.data?.find((i) => i?.id === Number(data?.line_manager));
          setValue('line_manager', filterOne || '');
        });
    }
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    dispatch(GetAllowedPayableAccount());
    (isClone || id || singleUserData?.id) && dispatch(GetConsultationCharge(isClone || id || singleUserData?.id));
    dispatch(GetUserRoles());
  }, []);

  useEffect(() => {
    dispatch(
      handleUserInfoActivityLogs({
        check: '',
      })
    );
  }, []);

  const handleOpenLineM = () => {
    if (allusersList?.data?.length === 0) {
      dispatch(
        GetAllUsers({
          start_point: 0,
          limit: 1000,
          search: '',
        })
      );
    }
  };

  const handleJoiningDate = (date) => {
    setValue('joining_date', date);
    dispatch(
      handleUserInfoActivityLogs({
        check: 'addUpdate',
        id: `Joining Date`,
        newLog: date ? moment(date).format('DD-MM-YYYY') : '',
        updatedBy: userData?.name,
        prevValue: userInfoOld?.joining_date ? moment(userInfoOld?.joining_date).format('DD-MM-YYYY') : '',
      })
    );
  };

  const handleDobDate = (date) => {
    setValue('dob', date);
    dispatch(
      handleUserInfoActivityLogs({
        check: 'addUpdate',
        id: `Date Of Birth`,
        newLog: date ? moment(date).format('DD-MM-YYYY') : '',
        updatedBy: userData?.name,
        prevValue: userInfoOld?.dob ? moment(userInfoOld?.dob).format('DD-MM-YYYY') : '',
      })
    );
  };

  const handlePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleContractEndDate = (date) => {
    setValue('contract_end_date', date);
    dispatch(
      handleUserInfoActivityLogs({
        check: 'addUpdate',
        id: `Contract End Date`,
        newLog: date ? moment(date).format('DD-MM-YYYY') : '',
        updatedBy: userData?.name,
        prevValue: userInfoOld?.contract_end_date ? moment(userInfoOld?.contract_end_date).format('DD-MM-YYYY') : '',
      })
    );
  };

  const handleImages = (userId) => {
    if (userImageObj) {
      dispatch(
        UserImage({
          document: userImageObj,
          type: 'user_image',
          id: userId,
        })
      );
    }
    if (stampImageObj) {
      dispatch(
        UserStampImage({
          document: stampImageObj,
          type: 'user_stamp',
          id: userId,
        })
      );
    }
    if (signatureImageObj) {
      dispatch(
        UserSignatureImage({
          document: signatureImageObj,
          type: 'digital_signature',
          id: userId,
        })
      );
    }
  };

  const handleUser = (data) => {
    var fJoinDate = watch('joining_date') ? moment(watch('joining_date')).format('DD-MM-YYYY') : '';
    var fDob = watch('dob') ? moment(watch('dob')).format('DD-MM-YYYY') : '';
    var fContrctDate = watch('contract_end_date') ? moment(watch('contract_end_date')).format('DD-MM-YYYY') : '';

    data.joining_date = fJoinDate;
    data.fDob = fDob;
    data.contract_end_date = fContrctDate;
    data.line_manager = data?.line_manager?.id || '';
    data.inactive_user = 'Active';
    data.consultation_charge_id = watch('consultation_charge')?.id || '';
    data.maximum_discount_percentage = '';

    const body = {
      id: id || singleUserData?.id,
      userObj: data,
    };

    if (id || (isClone === null && singleUserData?.id)) {
      body.userObj.comment = '';
      body.userObj.activity_log = user_info_activity_log;
      dispatch(UpdateUser(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.id) {
            // newtStep(2);
            // console.log(data);
            handleImages(data?.id);
            dispatch(handleUserInfoActivityLogs());
          }
        });
    } else {
      dispatch(AddUser(body.userObj))
        .unwrap()
        .then(({ data }) => {
          if (data?.id) {
            newtStep(1);
            handleImages(data?.id);
            dispatch(UserCloneStatus(null));
          }
        });
    }
  };

  const genderList = ['Male', 'Female', 'Other'];
  const handleDeleteImg = () => {
    const body = {
      id: id,
      table: actionId?.table,
      column: actionId?.image,
      id_column: actionId?.id_column,
    };
    dispatch(RemoveUserImage(body))
      .unwrap()
      .then(({ data }) => {
        // if (data?.success) {
        setIsConfirm(false);
        setOpenDelete(false);
        dispatch(
          handleUserImage({
            type: actionId?.image,
          })
        );
        setActionId(null);
        if (actionId?.image === 'image') {
          setUserImageObj(null);
        } else if (actionId?.image === 'signature') {
          setSignatureImageObj(null);
        } else if (actionId?.image === 'stamp') {
          setStampImageObj(null);
        }
        // }
      });
  };

  useEffect(() => {
    if (isConfirm) {
      // if (actionId?.image === 'image' && userImageObj) {
      //   setUserImageObj(null);
      //   console.log(singleUserData);
      //   if (singleUserData?.id) {
      //     handleDeleteImg();
      //   } else {
      //     setIsConfirm(false);
      //     setOpenDelete(false);
      //     setActionId(null);
      //   }
      // } else if (actionId?.image === 'signature' && signatureImageObj) {
      //   setSignatureImageObj(null);
      //   if (singleUserData?.id) {
      //     handleDeleteImg();
      //   } else {
      //     setIsConfirm(false);
      //     setOpenDelete(false);
      //     setActionId(null);
      //   }
      // } else if (actionId?.image === 'stamp' && stampImageObj) {
      //   setStampImageObj(null);
      //   if (singleUserData?.id) {
      //     handleDeleteImg();
      //   } else {
      //     setIsConfirm(false);
      //     setOpenDelete(false);
      //     setActionId(null);
      //   }
      // } else {
      //   handleDeleteImg();
      // }
      handleDeleteImg();
    }
  }, [isConfirm]);

  const handleCancelImg = (table, image, id_column) => {
    setActionId({
      table,
      image,
      id_column,
    });
    setOpenDelete(true);
  };

  // console.log({ singleUserData });
  const handlePasswordFocus = (event) => {
    setAnchorEl(event.currentTarget);
    console.log(event.currentTarget)
  };

  const handlePasswordBlur = () => {
    setAnchorEl(null);
  };

  const validatePassword = (value) => {
    const validations = {
      required: !value,
      minLength: value?.length < 8,
      letter: !/[a-zA-Z]/.test(value),
      number: !/[0-9]/.test(value),
      specialChar: !/[@$!%*?&]/.test(value)
    };

    if (validations.required) return "Password is required";
    if (validations.minLength) return "Password must be at least 8 characters";
    if (validations.letter) return "Password must contain at least one letter";
    if (validations.number) return "Password must contain at least one number";
    if (validations.specialChar) return "Password must contain at least one special character (@$!%*?&)";

    return true;
  };

  return (
    <>
      <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleUser)}>
        <Grid item xs={12} lg={7}>
          <Grid container marginTop spacing={2}>
            <Grid item xs={12} md={6}>
              <MuiTextField
                isRequired={true}
                name="name"
                label={t('Full Name')}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Name`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.name,
                    })
                  );
                }}
                control={control}
                rules={{
                  required: !id ? 'Full Name is required' : false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="other_name"
                label={t('other_name')}
                control={control}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Other Name`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.other_name,
                    })
                  );
                }}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiPhoneNumberField
                name="phone"
                defaultValue={watch('phone')}
                label="Phone Number"
                required={true}
                onChangeCallback={(phone, data) => {
                  setValue('phone', data?.inputValue);
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Phone`,
                      newLog: data?.inputValue,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.phone || '',
                    })
                  );
                }}
                control={control}
              />
              {/* <MuiTextField
                name="phone"
                label={t('Mobile Number')}
                type="number"
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              /> */}
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                isRequired={true}
                name="email"
                label={t('Email')}
                control={control}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Email`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.email,
                    })
                  );
                }}
                rules={{
                  required: !id ? 'Email is required' : false,
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: t('invalid_email'),
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                size="small"
                focused
                type={showPassword ? 'text' : 'password'}
                label={t("Password")}
                {...register('password', {
                  validate: validatePassword
                })}
                sx={{
                  fontWeight: 400,
                  fontSize: 16
                }}
                onFocus={handlePasswordFocus}
                onBlur={handlePasswordBlur}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handlePasswordVisibility} edge="end">
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              {/* <TextField
                isRequired={!id}
                fullWidth
                size="small"
                focused={true}
                label="Password"
                type={showPassword ? 'password' : 'text'}
                control={control}
                {...register('password', {
                  validate: validatePassword
                })}
                onChange={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `password`,
                      newLog: '*****',
                      updatedBy: userData?.name,
                      prevValue: '*****',
                    })
                  );
                }}
                rules={{
                  required: !id ? 'Password is required' : false,
                  minLength: {
                    value: 8,
                    message: 'Password must be at least 8 characters long',
                  },
                  pattern: {
                    value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                    message: 'Password must include uppercase, lowercase, number, and special character',
                  },
                }}
                onFocus={handlePasswordFocus}
                onBlur={handlePasswordBlur}
              >
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </TextField> */}
              <Popper sx={{ zIndex: 999999 }} open={Boolean(anchorEl)} anchorEl={anchorEl} placement="bottom-start">
                <Paper sx={{
                  background: '#f9f9f9',
                  padding: '10px',
                  borderRadius: '4px',
                  boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                }}>
                  <Stack spacing={1} sx={{ pl: 1 }}>
                    <Typography
                      variant="caption"
                      color={/[A-Z]/.test(watch('password')) ? 'success.main' : 'text.secondary'}
                    >
                      • {t("One uppercase letter")}
                    </Typography>
                    <Typography
                      variant="caption"
                      color={/[a-z]/.test(watch('password')) ? 'success.main' : 'text.secondary'}
                    >
                      • {t("One lowercase letter")}
                    </Typography>
                    <Typography
                      variant="caption"
                      color={/\d/.test(watch('password')) ? 'success.main' : 'text.secondary'}
                    >
                      • {t("One number")}
                    </Typography>
                    <Typography
                      variant="caption"
                      color={/[@$!%*?&]/.test(watch('password')) ? 'success.main' : 'text.secondary'}
                    >
                      • {t("One special character")}
                    </Typography>
                    <Typography
                      variant="caption"
                      color={(watch('password')).length >= 8 ? 'success.main' : 'text.secondary'}
                    >
                      • {t("At least 8 characters")}
                    </Typography>
                  </Stack>
                </Paper>
              </Popper>
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                label={t('Nationality')}
                name="country_id"
                isRequired={!watch('country_id')?.label}
                list={country_list}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Nationality`,
                      newLog: v?.label || '',
                      updatedBy: userData?.name || '',
                      prevValue: userInfoOld?.country_id?.label || '',
                    })
                  );
                }}
                isOptionEqualToValue={(option, value) => option?.value === value?.value}
                getOptionLabel={(option) => option.label || ''}
                renderOption={(props, option) => (
                  <li {...props}>
                    <Box component="span" mr={2}>
                      <ReactCountryFlag countryCode={option.code} svg />
                    </Box>
                    {option.label}
                  </li>
                )}
                endIcon={
                  watch('country_id')?.code && <ReactCountryFlag countryCode={watch('country_id')?.code || ''} svg />
                }
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiSelect
                isRequired={false}
                label={t('Gender')}
                name="gender"
                changeHandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Gender`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.gender,
                    })
                  );
                }}
                control={control}
                rules={{
                  required: false,
                }}
              >
                {genderList?.map((item) => (
                  <MenuItem value={item || watch('gender')}>{item}</MenuItem>
                ))}
              </MuiSelect>
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="national_id"
                label={t('National Id')}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `National Id`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.national_id,
                    })
                  );
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                isRequired={true}
                label="Role"
                name="role_id"
                list={userRolesList}
                getOptionLabel={(option) => option?.role || ''}
                isOptionEqualToValue={(option, value) => option?.role == value?.role}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Role`,
                      newLog: v?.role,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.role_id?.role,
                    })
                  );
                }}
                control={control}

                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                isRequired={false}
                name="employee_id"
                label={t('Employee Id')}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Employee Id`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.employee_id,
                    })
                  );
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            {/* <Grid item xs={12} md={6}>
              <MuiTextField
                name="maximum_discount_percentage"
                label={t('Allowed Discount(%)')}
                type="number"
                inputValue={watch('maximum_discount_percentage')}
                changehandler={(newValue) => {
                  if (newValue <= 100) {
                    setValue('maximum_discount_percentage', newValue);
                    dispatch(
                      handleUserInfoActivityLogs({
                        check: 'addUpdate',
                        id: `Maximum Discount Percentage`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: userInfoOld?.maximum_discount_percentage,
                      })
                    );
                  } else {
                    toast.warn('% less than 100');
                  }
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid> */}
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                label={t('Default Consultation')}
                name="consultation_charge"
                disabled={!id}
                list={consultationChargeList}
                changehandler={(newValue) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Consultation Charge`,
                      newLog: `${newValue?.code || ''}${newValue?.english_description || ''}`,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.consultation_charge,
                    })
                  );
                }}
                getOptionLabel={(option) => {
                  var optionName = option?.code ? `${option?.code || ''}${option?.english_description || ''}` : '';
                  return optionName;
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="contractual_hour"
                label={t('Contractual Hour')}
                type="number"
                control={control}
                changehandler={(newValue) => {
                  setValue('contractual_hour', newValue);
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Contractual Hour`,
                      newLog: newValue,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.contractual_hour,
                    })
                  );
                }}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <CustomDatePicker
                label="Date Of Birth"
                selected={watch('dob')}
                maxDate={new Date()}
                onChange={(date) => handleDobDate(date)}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <MuiTextField
                isRequired={false}
                name="employment_type"
                label={t('Employment Type')}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Employment Type`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.employment_type,
                    })
                  );
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <MuiTextField
                isRequired={false}
                name="contract_type"
                label={t('Contract Type')}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Contract Type`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.contract_type,
                    })
                  );
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <CustomDatePicker
                label="Joining Date"
                selected={watch('joining_date')}
                onChange={(date) => handleJoiningDate(date)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <CustomDatePicker
                label="Contract End Date"
                selected={watch('contract_end_date')}
                onChange={(date) => handleContractEndDate(date)}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                isRequired={false}
                label="Line Manager"
                name="line_manager"
                list={allusersList?.data}
                getOptionLabel={(option) => option?.name || ''}
                isOptionEqualToValue={(option, value) => option?.id == value?.id}
                onOpen={() => handleOpenLineM()}
                changehandler={(newValue) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Line Manager`,
                      newLog: newValue?.name,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.line_manager,
                    })
                  );
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                isRequired={false}
                name="personal_email"
                label={t('Personal Email')}
                control={control}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Personal Email`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.personal_email,
                    })
                  );
                }}
                rules={{
                  required: false,
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: t('invalid_email'),
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                label={t('Employee Discount')}
                name="employee_discount_dropdown"
                list={['Relative']}
                getOptionLabel={(option) => option || ''}
                isOptionEqualToValue={(option, value) => option === value}
                control={control}
                changehandler={(v) => {
                  if (!v) setValue('employee_discount', '');
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Employee Discount`,
                      newLog: v?.title,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.employee_discount_dropdown,
                    })
                  );
                }}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            {watch('employee_discount_dropdown') && (
              <Grid item xs={12} md={6}>
                <MuiTextField
                  name="employee_discount"
                  label={t('Discount(%)')}
                  type="number"
                  control={control}
                  changehandler={(newValue) => {
                    if (newValue <= 100) {
                      setValue('employee_discount', newValue);
                      dispatch(
                        handleUserInfoActivityLogs({
                          check: 'addUpdate',
                          id: `Discount(%)`,
                          newLog: newValue,
                          updatedBy: userData?.name,
                          prevValue: userInfoOld?.employee_discount,
                        })
                      );
                    }
                  }}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            )}

            <Grid item xs={12} md={6}>
              <MuiCheckBox
                label={t('Send Welcome Email')}
                name="send_welcome_email"
                control={control}
                changehandler={(e) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Send Welcome Email`,
                      newLog: e.target.checked ? `active` : 'inactive',
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.send_welcome_email ? `active` : 'inactive',
                    })
                  );
                }}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12} lg={5}>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('gallery')}</HeadTitle>
            </TitleWrapper>
          </Grid>

          {/* <Box sx={logoDiv}>
            <Avatar
              src={signatureShow}
              sx={{
                borderRadius: '0',
                width: '50%',
                height: '50%',
                margin: 'auto',
              }}
            />
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'center',
              }}
            >
              <Button
                variant="contained"
                component="label"
                sx={{
                  marginTop: '10px',
                  textTransform: 'capitalize',
                }}
                onChange={(e) => {
                  const [file] = e.target.files;
                  setSignatureShow(URL.createObjectURL(file));
                  setSignature(e.target.files[0]);
                }}
              >
                browse logo
                <input type="file" hidden />
              </Button>
            </Box>
          </Box> */}
          <LogoDiv>
            <Box className="imgCrossStyle">
              {(singleUserData?.image || userImageObj) && (
                <IconButton onClick={() => handleCancelImg('users', 'image', 'id')}>
                  <DeleteIcon />
                </IconButton>
              )}
              <UploadLogo
                uploadText={t('user_image')}
                // logoshow={userImage}
                // setlogoshow={setUserImage}
                isImage={singleUserData?.image}
                sendLogo={setUserImageObj}
                isDelete={isConfirm && actionId?.image === 'image'}
              />
            </Box>
            <Box className="imgCrossStyle">
              {(singleUserData?.signature || signatureImageObj) && (
                <IconButton onClick={() => handleCancelImg('user_informations', 'signature', 'user_id')}>
                  <DeleteIcon />
                </IconButton>
              )}
              <UploadLogo
                uploadText={t('digital_signature_user')}
                // logoshow={signatureImage}
                // setlogoshow={setSignatureImage}
                isImage={singleUserData?.signature}
                sendLogo={setSignatureImageObj}
                isDelete={isConfirm && actionId?.image === 'signature'}
              />
            </Box>
            <Box className="imgCrossStyle">
              {(singleUserData?.stamp || stampImageObj) && (
                <IconButton onClick={() => handleCancelImg('user_informations', 'stamp', 'user_id')}>
                  <DeleteIcon />
                </IconButton>
              )}
              <UploadLogo
                uploadText={t('user_stamp')}
                // logoshow={stampImage}
                // setlogoshow={setStampImage}
                isImage={singleUserData?.stamp}
                sendLogo={setStampImageObj}
                isDelete={isConfirm && actionId?.image === 'stamp'}
              />
            </Box>
          </LogoDiv>
        </Grid>

        <Grid item xs={12} lg={12}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('other_information')}</HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                label={t('Allowed Payable Accounts')}
                name="allowed_payable_accounts"
                list={allowedPayableAccountList}
                getOptionLabel={(option) => option.title || ''}
                isOptionEqualToValue={(option, value) => option.title === value.title}
                control={control}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Allowed Payable Accounts`,
                      newLog: v?.title,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.allowed_payable_accounts?.title,
                    })
                  );
                }}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="qualification"
                label={t('Qualification')}
                control={control}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Qualification`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.qualification,
                    })
                  );
                }}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="position"
                label={t('Position')}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Position`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.position,
                    })
                  );
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                isRequired={false}
                name="registration_no"
                label={t('Physician Id')}
                control={control}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Physician Id`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.registration_no,
                    })
                  );
                }}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="license_no"
                label={t('License No')}
                control={control}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `License No`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.license_no,
                    })
                  );
                }}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="emergency_contact_person"
                label={t('Emergency Contact Person')}
                control={control}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Emergency Contact Person`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.emergency_contact_person,
                    })
                  );
                }}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="emergency_mobile_no"
                label={t('Emergency Mobile No.')}
                control={control}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Emergency Mobile No.`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.emergency_mobile_no,
                    })
                  );
                }}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            {/* <Grid item xs={12} md={6}>
              <MuiCheckBox
                name="inactive_user"
                label={t('Inactive User')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid> */}
            <Grid item xs={12}>
              <MuiTextField
                name="address"
                label={t('Address')}
                changehandler={(v) => {
                  dispatch(
                    handleUserInfoActivityLogs({
                      check: 'addUpdate',
                      id: `Address`,
                      newLog: v,
                      updatedBy: userData?.name,
                      prevValue: userInfoOld?.address,
                    })
                  );
                }}
                multiline
                rows={3}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>

        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn text={t('Reset')} endIcon={<FlipCameraAndroidIcon />} onClick={() => reset()} />
          <MuiSubmitBtn text={t('save')} variant="contained" />
        </Grid>
      </Grid>

      {/* <Grid container>
        <Grid item xs={12} md={7}>
          <GeneralDocuments type="user_document" idFromCom={isClone || id || singleUserData?.id} />
        </Grid>
        <Grid item xs={12} md={5}></Grid>
      </Grid> */}

      {openDelete && (
        <MuiModal size="xs" isdelete={setIsConfirm} open={openDelete} close={() => setOpenDelete(false)}>
          <Typography align="center" fontSize={18}>
            {t('delete_confirmation_msg')}
          </Typography>
        </MuiModal>
      )}
    </>
  );
};

export default UserInfo;

{
  /* <Grid item xs={12}>
<TitleWrapper>
  <HeadTitle>
    <GoBack to="/users" />
    {t('profile')}
  </HeadTitle>
</TitleWrapper>
</Grid> */
}
