import React, { useEffect, useState } from 'react';
import { Box, Button, FormControl, Grid, InputLabel, MenuItem, OutlinedInput } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import MuiAutoComplete from '../../../components/form/MuiAutoComplete';
import MuiCheckBox from '../../../components/form/MuiCheckBox';
import MuiSelect from '../../../components/form/MuiSelect';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../components/form/MuiTextField';

import { ageCalculator, getDateFormate, getToday } from '../../../constants/helper';
import PermissionsGate from '../../../routes/permissions/PermissionsGate';
import { RandomGeneratedCode } from '../../../services/shared/SharedApi';
import { HeadTitle, TitleWrapper } from '../../../services/shared/sharedStyle';

import {
  AddPatient,
  CreateRespondioContact,
  GetCreditCompanies,
  PatientCredit,
  SinglePatientInsurance,
  UpdatePatient,
  UpdateTempPatient,
  ViewPatient,
} from '../config/PatientApi';
import {
  handlePatientActivityLogs,
  handlePatientInsuranceObj,
  handlePatienType,
  handleResetInsCredit,
} from '../config/PatientSlice';
import PatientInsuranceModal from './PatientInsuranceModal';
import { toast } from 'react-toastify';
import { SearchPatient } from '../../schedules/pages/appointments/config/AppointmentApi';
import { handleAppointmentData } from '../../schedules/pages/appointments/config/AppointmentSlice';
import { country_list } from '../../../services/shared/SharedObjects';
import { useRef } from 'react';
import hijriDate from 'hijri-date';
import { pWrapper } from './AddUpdatePatient';
import moment from 'moment';
import { MuiPhoneNumberField } from 'src/components/form/MuiPhoneNumberField';
import ReactCountryFlag from 'react-country-flag';
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok';
import PatientCreditModal from './PatientCreditModal';
import { GetPatientSettings } from 'src/features/business-unit/business-unit-profile/config/BusinessUnitApi';
import PatientProfileMergeModal from './PatientProfileMergeModal';
import { SearchReferral } from 'src/features/tabebek-settings/appointment-referrals/referrals/config/ReferralSettingApi';
const PatientProfile = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    handleSubmit,
    control,
    reset,
    setValue,
    watch,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      patient_mrn: '',
      registration_date: getDateFormate(getToday()),
      salutation: '',
      first_name: '',
      middle_name: '',
      email: '',
      phone: '',
      password: '',
      id_type: 'ID',
      iqama_id_no: '',
      passport: '',
      family_name: '',
      gender: '',
      date_of_birth: null,
      age: '',
      hijri_date_of_birth: '',
      bill_type: '',
      religion: '',
      profession: '',
      language: '',
      new_born: false,
      reference_mrn: '',
      company_id: '',
      address: '',
      marital_status: '',
      location: '',
      patient_source: '',
      referred_by: '',
      parent_employer: '',
      blood_group: '',
      patient_categorie: '',
      emergency_contact_person: '',
      emergency_contact_no: '',
      emergency_relationship: '',
      consulting_doctor_id: null,
      speciality_id: '',
      country_id: null,
      paid_credit_id: '',
      send_wellcome_email: false,
    },
  });
  const {
    buSpecialitiesList,
    buUserList,
    // randomCode,
  } = useSelector((state) => state.SharedSlice);
  const { SearchReferralData } = useSelector((state) => state.ReferralSettingSlice);
  const { patientInsuranceObj, singlePatientView, creditCompanyList, activityLogs, fRequestObj } = useSelector(
    (state) => state.PatientSlice
  );
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { patient_basic_Information } = roleHasPermissionList;
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const logedInBUObj = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;
  const { patientRequiredFieldsSett } = useSelector((state) => state.BusinessUnitProfileSlice);
  var hijriInput = document.getElementById('calender');
  const settings = logedinBusinessunitList[0]?.setting;

  console.log({ patientRequiredFieldsSett });

  // if (hijriInput) hijriInput.value = singlePatientView?.hijri_date_of_birth || '';

  // const [logoShow, setLogoShow] = useState(null);
  // const [logoObj, setLogoObj] = useState(null);
  const [show, setShow] = useState(false);
  const [showCredit, setShowCredit] = useState(false);
  const [type, setType] = useState('');
  const [updatePatientData, setUpdatePatientData] = useState();
  const [showMegreModal, setShowMergeModal] = useState(false);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(
      GetPatientSettings({
        keyword: 'required_field',
      })
    );
    dispatch(handleResetInsCredit());
    if (id) {
      dispatch(ViewPatient(id))
        .unwrap()
        .then(({ data: { data, success } }) => {
          if (success) {
            setUpdatePatientData(data);
            const isCode = country_list?.find((i) => i?.value == data?.country_id?.value);
            dispatch(handlePatienType(data?.bill_type));
            setValue('patient_mrn', data?.patient_mrn);
            setValue('registration_date', getDateFormate(new Date(data?.registration_date)));
            setValue('salutation', data?.salutation);
            setValue('first_name', data?.first_name || '');
            setValue('middle_name', data?.middle_name || '');
            setValue('full_name', data?.full_name || '');
            setValue('other_name', data?.other_name || '');
            setValue('email', data?.email || '');
            setValue('password', data?.password || '');
            setValue('id_type', data?.id_type || '');
            setValue('passport', data?.passport || '');
            setValue('iqama_id_no', data?.iqama_id_no || '');
            setValue('family_name', data?.family_name || '' || '');
            setValue('date_of_birth', data?.date_of_birth || '');
            // setValue('age', data?.age || '');

            const { age, ageInHijri } = ageCalculator(data?.date_of_birth);
            setValue('age', `${age?.years} year, ${age?.months} month, ${age?.days} days. `);

            // setValue('hijri_date_of_birth', data?.hijri_date_of_birth);
            var hijriInput1 = document.getElementById('calender');
            if (hijriInput1) hijriInput1.value = data?.hijri_date_of_birth;
            setValue('bill_type', data?.bill_type || '');
            setValue('phone', data?.phone || '');
            setValue('religion', data?.religion || '');
            setValue('profession', data?.profession || '');
            setValue('language', data?.language || '');
            setValue('new_born', data?.new_born || '');
            setValue('send_wellcome_email', data?.send_wellcome_email || '');
            setValue('reference_mrn', data?.reference_mrn || '');
            setValue('company_id', data?.company_id || '');
            setValue('address', data?.address || '');
            setValue('marital_status', data?.marital_status || '');
            setValue('location', data?.location || '');
            setValue('patient_source', data?.patient_source || '');
            setValue('referred_by', data?.referral_information || '');
            setValue('blood_group', data?.blood_group || '');
            setValue('patient_categorie', data?.patient_categorie || '');
            setValue('emergency_contact_person', data?.emergency_contact_person || '');
            setValue('emergency_contact_no', data?.emergency_contact_no || '');
            setValue('emergency_relationship', data?.emergency_relationship || '');
            setValue('consulting_doctor_id', data?.consulting_doctor_id || '');
            setValue('speciality_id', data?.speciality_id || '');
            setValue('country_id', isCode || '');
            setValue('gender', data?.gender || '');
            setValue('paid_credit_id', data?.paid_credit_id || '');
            if (data?.register_type === 'Temporary' && !watch('patient_mrn')) {
              dispatch(RandomGeneratedCode('patient_mrn'))
                .unwrap()
                .then(({ data: { data } }) => {
                  setValue('patient_mrn', data?.code);
                });
            }
          }
        });
    } else {
      if (!watch('patient_mrn')) {
        dispatch(RandomGeneratedCode('patient_mrn'))
          .unwrap()
          .then(({ data: { data } }) => {
            setValue('patient_mrn', data?.code);
          });
      }

      if (fRequestObj?.id) {
        setValue('email', fRequestObj?.email);
        setValue('phone', fRequestObj?.phone_number);
        setValue('date_of_birth', fRequestObj?.dob);
        setValue('marital_status', fRequestObj?.marital_status);
        setValue('religion', fRequestObj?.religion);
        setValue('id_type', fRequestObj?.id_type);
        setValue('iqama_id_no', fRequestObj?.government_id || '');
        setValue('country_id', fRequestObj?.nationality || '');
      }
    }
  }, []);

  useEffect(() => {
    if (!id) {
      if (watch('id_type') === 'ID') {
        setValue('country_id', country_list[0]);
      } else {
        setValue('country_id', null);
      }
    }
  }, [watch('id_type')]);

  const handleDateOfBirth = (newValue) => {
    if (!newValue) {
      setValue('date_of_birth', null);
      setValue('hijri_date_of_birth', ``);
      hijriInput.value = '';
      dispatch(
        handlePatientActivityLogs({
          check: 'addUpdate',
          id: `Date of Birth`,
          newLog: 'N/A',
          updatedBy: userData?.name,
          prevValue: singlePatientView?.date_of_birth
            ? moment(singlePatientView?.date_of_birth).format('DD-MM-YYYY')
            : 'N/A',
        })
      );
      dispatch(
        handlePatientActivityLogs({
          check: 'addUpdate',
          id: `Hijri Date of Birth`,
          newLog: 'N/A',
          updatedBy: userData?.name,
          prevValue: singlePatientView?.hijri_date_of_birth || 'N/A',
        })
      );
      dispatch(
        handlePatientActivityLogs({
          check: 'addUpdate',
          id: `age`,
          newLog: 'N/A',
          updatedBy: userData?.name,
          prevValue: singlePatientView?.age || 'N/A',
        })
      );
      setValue('age', ``);
    } else {
      setValue('date_of_birth', newValue);
      const { age, ageInHijri } = ageCalculator(newValue);
      setValue('age', `${age?.years} year, ${age?.months} month, ${age?.days} days. `);
      setValue('hijri_date_of_birth', `${ageInHijri?.hijriYear}-${ageInHijri?.hijriMonth}-${ageInHijri?.hijriDay}`);
      hijriInput.value = `${ageInHijri?.hijriYear}-${ageInHijri?.hijriMonth}-${ageInHijri?.hijriDay}`;
      dispatch(
        handlePatientActivityLogs({
          check: 'addUpdate',
          id: `Date of Birth`,
          newLog: moment(newValue).format('DD-MM-YYYY'),
          updatedBy: userData?.name,
          prevValue: moment(singlePatientView?.date_of_birth).format('DD-MM-YYYY'),
        })
      );
    }
  };

  const handleHijriDate = () => {
    if (hijriInput?.value) {
      var newone = hijriInput?.value?.split('-');
      var newdate = new hijriDate(Number(newone[2]), Number(newone[1]), Number(newone[0]));
      const dayGreg = newdate.toGregorian();
      // setValue('date_of_birth', dayGreg);
      handleDateOfBirth(dayGreg);
      dispatch(
        handlePatientActivityLogs({
          check: 'addUpdate',
          id: `Hijri Date of Birth`,
          newLog: hijriInput?.value,
          updatedBy: userData?.name,
          prevValue: singlePatientView?.hijri_date_of_birth,
        })
      );
    }
  };

  const handleIqamaId = (newValue) => {
    const strValue = newValue.toString();
    if (strValue.length > 10 && strValue?.length !== 10) {
      return;
    }
    if (watch('id_type') === 'ID') {
      if (strValue?.charAt(0) <= '1' || strValue?.charAt(0) === '') {
        setValue('iqama_id_no', strValue);
      } else {
        toast.warn('id must start with 1.');
      }
    } else if (watch('id_type') === 'Iqama') {
      if (strValue?.charAt(0) === '2' || strValue?.charAt(0) === '') {
        setValue('iqama_id_no', strValue);
      } else {
        toast.warn('iqama number must start with 2.');
      }
    } else {
      setValue('iqama_id_no', strValue);
    }
  };

  const handleBillType = (newValue) => {
    dispatch(handlePatienType(newValue));
    dispatch(
      handlePatientActivityLogs({
        check: 'addUpdate',
        id: `Bill Type`,
        newLog: newValue,
        updatedBy: userData?.name,
        prevValue: singlePatientView?.bill_type,
      })
    );
    if (newValue === 'Insurance') {
      dispatch(SinglePatientInsurance(id));
      setType(newValue);
      setShow(true);
    }
    if (newValue === 'Credit') {
      dispatch(PatientCredit(id));
      setType(newValue);
      setShowCredit(true);
    }
  };

  const handlePatientTitle = (newValue) => {
    if (newValue === 'Mr' || newValue === 'Ms') setValue('gender', 'Male');
    else if (newValue === 'Mrs' || newValue === 'Miss') setValue('gender', 'Female');
    else setValue('gender', '');

    dispatch(
      handlePatientActivityLogs({
        check: 'addUpdate',
        id: `Title`,
        newLog: newValue,
        updatedBy: userData?.name,
        prevValue: singlePatientView?.salutation,
      })
    );
  };

  const handleAddUpdateProfile = (data) => {
    var dob = data?.date_of_birth ? getDateFormate(new Date(data?.date_of_birth)) : '';
    data.language = watch('language') || '';
    data.patient_categorie = watch('patient_categorie') || '';
    data.patient_source = watch('patient_source')?.title || '';
    data.paid_credit_id = watch('paid_credit_id')?.id || null;
    data.registration_date = id ? '' : getDateFormate(getToday());
    data.hijri_date_of_birth = hijriInput?.value;
    data.date_of_birth = dob;
    data.referred_by = watch('referred_by')?.id || '';
    data.activity_logs = id && activityLogs?.length > 0 ? activityLogs : null;
    if (fRequestObj?.id) data.file_request_id = fRequestObj?.id;

    if (type === 'Insurance') {
      const { selectedInsurance, selectedPolicy, selectedClass, memberId } = patientInsuranceObj;
      data.insurance_company_id = selectedInsurance;
      data.policy_number = selectedPolicy?.policy_number;
      data.start_date = selectedPolicy?.start_date;
      data.expiry_date = selectedPolicy?.expiry_date;
      data.coinsurance_by = selectedPolicy?.coinsurance_by;
      data.deductible_by = selectedPolicy?.deductible_by;
      data.approval_limit = selectedClass?.approval_limit;
      data.coinsurance = selectedClass?.coinsurance;
      data.coinsurance_maximum = selectedClass?.coinsurance_maximum;
      data.class_id = selectedClass?.id;
      data.policy_id = selectedPolicy?.id;
      data.member_id = memberId;
      data.business_unit_id = logedInBUObj?.id;
    }
    if (type === 'Credit') {
      const { selectedCredit } = patientInsuranceObj;
      data.credit_company_id = selectedCredit || null;
    }

    if (id) {
      if (singlePatientView?.register_type === 'Temporary') {
        dispatch(
          UpdateTempPatient({
            id,
            patientObj: data,
          })
        )
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              dispatch(
                handlePatientInsuranceObj({
                  check: 'remove',
                })
              );
              // dispatch(
              //   SearchPatient({
              //     search: watch('patient_mrn'),
              //   })
              // )
              //   .unwrap()
              //   .then(({ data: { data } }) => {
              //     dispatch(
              //       handleAppointmentData({
              //         check: 'patient',
              //         value: data[0],
              //       })
              //     );
              //     dispatch(
              //       handleAppointmentData({
              //         check: 'patientBillType',
              //         value: data[0]?.bill_type,
              //       })
              //     );
              //   });
              // navigate('/patient');
              dispatch(handlePatientActivityLogs());
            }
          });
      } else {
        dispatch(
          UpdatePatient({
            id,
            patientObj: data,
          })
        )
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              dispatch(
                handlePatientInsuranceObj({
                  check: 'remove',
                })
              );
              // dispatch(
              //   SearchPatient({
              //     search: watch('patient_mrn'),
              //   })
              // )
              //   .unwrap()
              //   .then(({ data: { data } }) => {
              //     dispatch(
              //       handleAppointmentData({
              //         check: 'patient',
              //         value: data[0],
              //       })
              //     );
              //     dispatch(
              //       handleAppointmentData({
              //         check: 'patientBillType',
              //         value: data[0]?.bill_type,
              //       })
              //     );
              //   });
              // navigate('/patient');
              dispatch(handlePatientActivityLogs());
            }
          });
      }
    } else {
      dispatch(
        AddPatient({
          ...data,
          patient_portal_url: `${window.location.origin}/patient-auth/password/`,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(handlePatientActivityLogs());
            dispatch(
              handlePatientInsuranceObj({
                check: 'remove',
              })
            );

            if (window.location.origin === 'https://earthy.tabebek.com') {
              const rBody = {
                firstName: watch('first_name'),
                lastName: watch('middle_name'),
                phone: watch('phone'),
                email: watch('email'),
                language: 'ar',
                profilePic: '',
                countryCode: 'SA',
                status: 'open',
                patient_number: watch('patient_mrn'),
                gender: watch('gender'),
              };
              const filteredObject = Object.fromEntries(Object.entries(rBody).filter(([key, value]) => value !== ''));

              dispatch(CreateRespondioContact(filteredObject));
              // .unwrap()
              // .then(({ data }) => {
              //   console.log(data);
              //   if (data?.success) {
              //   }
              // });
            }

            navigate('/patient');
          }
        });
    }
  };

  const handleCancel = () => {
    navigate('/patient');
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleAddUpdateProfile(data))}
      >
        <Grid item xs={12}>
          <Box sx={pWrapper}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <MuiCheckBox
                  name="new_born"
                  label={t('new_born')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={6} textAlign={'right'}>
                {id && (
                  <Button variant="contained" onClick={() => setShowMergeModal(true)}>
                    Merge File
                  </Button>
                )}
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('patient_mrn')}
                  name="patient_mrn"
                  disabled={true}
                  // inputValue={randomCode}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('registration_date')}
                  name="registration_date"
                  disabled={true}
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiSelect
                  name="salutation"
                  label={t('Title')}
                  isRequired={patientRequiredFieldsSett?.salutation}
                  defaultValue={updatePatientData?.salutation || titlesList[0]}
                  changeHandler={(newValue) => handlePatientTitle(newValue)}
                  control={control}
                  rules={{
                    required: patientRequiredFieldsSett?.salutation,
                  }}
                >
                  <MenuItem value="">Choose</MenuItem>
                  {titlesList?.map((item) => (
                    <MenuItem value={item}>{item}</MenuItem>
                  ))}
                </MuiSelect>
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('First Name')}
                  name="first_name"
                  isRequired={patientRequiredFieldsSett?.first_name}
                  inputValue={`${watch('first_name')?.charAt(0).toUpperCase()}${watch('first_name')?.slice(1)}`}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `First Name`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.first_name,
                      })
                    );
                  }}
                  handleBlur={(newValue) => {
                    setValue('full_name', `${newValue} ${watch('middle_name')} ${watch('family_name')}`);
                  }}
                  control={control}
                  rules={{
                    required: patientRequiredFieldsSett?.first_name,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('middle_name')}
                  name="middle_name"
                  isRequired={patientRequiredFieldsSett?.middle_name}
                  inputValue={`${watch('middle_name')?.charAt(0).toUpperCase()}${watch('middle_name')?.slice(1)}`}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Middle Name`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.middle_name,
                      })
                    );
                  }}
                  handleBlur={(newValue) => {
                    setValue('full_name', `${watch('first_name')} ${newValue} ${watch('family_name')}`);
                  }}
                  control={control}
                  rules={{
                    required: patientRequiredFieldsSett?.middle_name,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('family_name')}
                  name="family_name"
                  isRequired={patientRequiredFieldsSett?.family_name}
                  inputValue={`${watch('family_name')?.charAt(0).toUpperCase()}${watch('family_name')?.slice(1)}`}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Family Name`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.family_name,
                      })
                    );
                  }}
                  handleBlur={(newValue) => {
                    setValue('full_name', `${watch('first_name')} ${watch('middle_name')} ${newValue}`);
                  }}
                  control={control}
                  rules={{
                    required: patientRequiredFieldsSett?.family_name,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('Full Name')}
                  name="full_name"
                  isRequired={patientRequiredFieldsSett?.full_name}
                  inputValue={`${watch('full_name')?.charAt(0).toUpperCase()}${watch('full_name')?.slice(1)}`}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Full Name`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.full_name,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: patientRequiredFieldsSett?.full_name || '',
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('Other Name')}
                  name="other_name"
                  isRequired={patientRequiredFieldsSett?.other_name}
                  inputValue={`${watch('other_name')?.charAt(0).toUpperCase()}${watch('other_name')?.slice(1)}`}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Other Name`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.other_name || '',
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: patientRequiredFieldsSett?.other_name,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiSelect
                  isRequired={patientRequiredFieldsSett?.iqama_id_no}
                  label={t('id_type')}
                  name="id_type"
                  changeHandler={(newValue) => {
                    setValue('iqama_id_no', '');
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `ID Type`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.id_type,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: patientRequiredFieldsSett?.iqama_id_no,
                  }}
                >
                  <MenuItem value="">Choose</MenuItem>
                  {idTypeList?.map((item) => (
                    <MenuItem value={item}>{t(item)}</MenuItem>
                  ))}
                </MuiSelect>
              </Grid>
              <Grid
                item
                xs={12}
                md={3}
                sx={{
                  '.MuiOutlinedInput-input': {
                    textTransform: 'uppercase',
                  },
                }}
              >
                <MuiTextField
                  name="iqama_id_no"
                  label={t(watch('id_type'))}
                  isRequired={watch('id_type') ? true : false}
                  type={watch('id_type') !== 'PassPort' ? 'number' : 'text'}
                  inputValue={watch('iqama_id_no')}
                  changehandler={(newValue) => {
                    handleIqamaId(newValue);
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `ID No.`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.iqama_id_no,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  name="country_id"
                  label={t('country')}
                  isRequired={patientRequiredFieldsSett?.country_id}
                  defaultValue={country_list[0]}
                  list={country_list}
                  isOptionEqualToValue={(option, value) => option?.value === value?.value}
                  getOptionLabel={(option) => option?.label || ''}
                  renderOption={(props, option) => {
                    return (
                      <li {...props}>
                        <Box component="span" mr={2}>
                          <ReactCountryFlag countryCode={option?.code} svg />
                        </Box>
                        {option?.label}
                      </li>
                    );
                  }}
                  endIcon={
                    watch('country_id')?.code && <ReactCountryFlag countryCode={watch('country_id')?.code || ''} svg />
                  }
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Country`,
                        newLog: newValue?.label,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.country_id?.label,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: patientRequiredFieldsSett?.country_id,
                  }}
                />
              </Grid>
              {/* <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  name="country_id"
                  label={t('country')}
                  isRequired={true}
                  placeholder="select..."
                  defaultValue={patient_country_list[0]}
                  list={patient_country_list}
                  getOptionLabel={(option) => option?.label || ''}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Country`,
                        newLog: newValue?.label,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.country_id?.label,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid> */}
              <Grid item xs={12} md={3}>
                <MuiSelect
                  label={t('Gender')}
                  name="gender"
                  isRequired={patientRequiredFieldsSett?.gender}
                  // defaultValue={updatePatientData?.gender}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Gender`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.gender,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: patientRequiredFieldsSett?.gender,
                  }}
                >
                  <MenuItem value="">Choose</MenuItem>
                  {genderList?.map((item) => (
                    <MenuItem value={item}>{item}</MenuItem>
                  ))}
                </MuiSelect>
              </Grid>
              <Grid item xs={12} md={3}>
                <CustomDatePickerFrmHok
                  name={'date_of_birth'}
                  control={control}
                  label="Date Of Birth"
                  isRequired={patientRequiredFieldsSett?.date_of_birth}
                  rules={{
                    required: patientRequiredFieldsSett?.date_of_birth,
                  }}
                  errors={errors}
                  selected={watch('date_of_birth')}
                  maxDate={new Date()}
                  onChange={(newValue) => handleDateOfBirth(newValue)}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <Box
                  sx={{
                    '.MuiSvgIcon-root': {
                      fontSize: '1.3rem',
                    },
                  }}
                >
                  <FormControl focused fullWidth variant="outlined">
                    <InputLabel htmlFor="hijri_date_of_birth">{t('hijri_date_of_birth')}</InputLabel>
                    <OutlinedInput
                      id="calender"
                      label={t('hijri_date_of_birth')}
                      size="small"
                      onChange={(e) => {
                        setValue('date_of_birth', null);
                        setValue('age', ``);
                      }}
                    />
                  </FormControl>
                  <datepicker-hijri
                    placeholder="dd-mm-yyyy"
                    reference="calender"
                    placement="bottom"
                    date-format="iDD-iMM-iYYYY"
                    max-date={new Date()}
                    // selected-date="1441/02/01"
                    onClick={() => handleHijriDate()}
                  ></datepicker-hijri>
                </Box>
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('age')}
                  name="age"
                  disabled={true}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Age`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.age,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiPhoneNumberField
                  name="phone"
                  defaultValue={watch('phone')}
                  label="Phone Number"
                  required={patientRequiredFieldsSett?.phone}
                  onChangeCallback={(phone, data) => {
                    setValue('phone', data?.inputValue);
                    if (id) {
                      dispatch(
                        handlePatientActivityLogs({
                          check: 'addUpdate',
                          id: `Phone`,
                          newLog: data?.inputValue,
                          updatedBy: userData?.name,
                          prevValue: singlePatientView?.phone,
                        })
                      );
                    }
                  }}
                  control={control}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('email')}
                  name="email"
                  isRequired={patientRequiredFieldsSett?.email}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Email`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.email,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: patientRequiredFieldsSett?.email,
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: t('invalid_email'),
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiSelect
                  label={t('bill_type')}
                  name="bill_type"
                  isRequired={patientRequiredFieldsSett?.bill_type}
                  defaultValue={updatePatientData?.bill_type}
                  control={control}
                  changeHandler={(newValue) => handleBillType(newValue)}
                  rules={{
                    required: patientRequiredFieldsSett?.bill_type,
                  }}
                >
                  <MenuItem value="">Choose</MenuItem>
                  {billTypeList?.map((item) => (
                    <MenuItem value={item} onClick={(e) => handleBillType(e.target.innerText)}>
                      {t(item)}
                    </MenuItem>
                  ))}
                </MuiSelect>
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  label={t('language')}
                  name="language"
                  defaultValue={updatePatientData?.language}
                  list={languagesList}
                  isRequired={patientRequiredFieldsSett?.language}
                  isOptionEqualToValue={(option, value) => option === value}
                  getOptionLabel={(option) => option || ''}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Language`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.language,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: patientRequiredFieldsSett?.language,
                  }}
                />
              </Grid>

              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('profession')}
                  name="profession"
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Profession`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.profession,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                {/* <MuiTextField
                  label={t('referred_by')}
                  name="referred_by"
                  isRequired={false}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Refferred By`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.referred_by,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                /> */}
                <MuiAutoComplete
                  name="referred_by"
                  label={t('referred_by')}
                  ClearIcon={true}
                  list={SearchReferralData}
                  getOptionLabel={(option) => option?.name || ''}
                  isRequired={false}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Refferred By`,
                        newLog: newValue?.name,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.referral_information?.name,
                      })
                    );
                  }}
                  onOpen={() => {
                    dispatch(SearchReferral());
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('Parent/Patient Employer')}
                  name="parent_employer"
                  isRequired={false}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Parent/Patient Employer`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.parent_employer,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiCheckBox
                  name="send_wellcome_email"
                  label={t('Send Wellcome Email')}
                  disabled={!id}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              {/* credit company */}
              {watch('bill_type') === 'Insurance' && (
                <Grid item xs={12} md={3}>
                  <MuiAutoComplete
                    name="paid_credit_id"
                    label="Co-Insurance By"
                    list={creditCompanyList}
                    onOpen={() => {
                      if (creditCompanyList?.length === 0) {
                        dispatch(GetCreditCompanies());
                      }
                    }}
                    isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option?.name || ''}
                    changehandler={(newValue) => {
                      dispatch(
                        handlePatientActivityLogs({
                          check: 'addUpdate',
                          id: `Co-Insurance BY`,
                          newLog: newValue,
                          updatedBy: userData?.name,
                          prevValue: singlePatientView?.paid_credit_id && singlePatientView?.paid_credit_id?.name,
                        })
                      );
                    }}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
              )}
            </Grid>
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Box sx={pWrapper}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TitleWrapper>
                  <HeadTitle>{t('other_info')}</HeadTitle>
                </TitleWrapper>
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('reference_mrn')}
                  name="reference_mrn"
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Reference MRN`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.reference_mrn,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('company_id')}
                  name="company_id"
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Company ID`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.company_id,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiSelect
                  label={t('marital_status')}
                  name="marital_status"
                  defaultValue={updatePatientData?.marital_status}
                  changeHandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Marital Status`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.marital_status,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: patientRequiredFieldsSett?.marital_status,
                  }}
                >
                  <MenuItem value="">Choose</MenuItem>
                  {marriedList?.map((item) => (
                    <MenuItem value={item}>{t(item)}</MenuItem>
                  ))}
                </MuiSelect>
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  label={t('Location')}
                  name="location"
                  isRequired={patientRequiredFieldsSett?.location}
                  placeholder="Choose"
                  list={locationList}
                  isOptionEqualToValue={(option, value) => option === value}
                  getOptionLabel={(option) => option || ''}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Location`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.location,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: patientRequiredFieldsSett?.location,
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <MuiTextField
                  label={t('address')}
                  name="address"
                  multiline={true}
                  rows={4}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Address`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.address,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  label={t('Consulting Doctor')}
                  name="consulting_doctor_id"
                  list={buUserList}
                  getOptionLabel={(option) => option.name || ''}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Consulting Doctor`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue:
                          (singlePatientView?.consulting_doctor_id && singlePatientView?.consulting_doctor_id?.name) ||
                          'N/A',
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  label={t('patient_source')}
                  name="patient_source"
                  defaultValue={updatePatientData?.patient_source || ''}
                  list={patientSourceList}
                  isOptionEqualToValue={(option, value) => option === value}
                  getOptionLabel={(option) => option || ''}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Patient Source`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.patient_source || 'N/A',
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  label={t('speciality_id')}
                  name="speciality_id"
                  list={buSpecialitiesList}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  getOptionLabel={(option) => option?.speciality_name || ''}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Speciality`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue:
                          (singlePatientView?.speciality_id && singlePatientView?.speciality_id?.name) || 'N/A',
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('password')}
                  name="password"
                  type="password"
                  placeholder="********"
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Password`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.password,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiSelect
                  label={t('religion')}
                  name="religion"
                  defaultValue={updatePatientData?.religion}
                  changeHandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Religion`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.religion,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                >
                  <MenuItem value="">Choose</MenuItem>
                  {religionList?.map((item) => (
                    <MenuItem value={item}>{t(item)}</MenuItem>
                  ))}
                </MuiSelect>
              </Grid>

              <Grid item xs={12} md={3}>
                <MuiSelect
                  label={t('blood_group')}
                  name="blood_group"
                  defaultValue={updatePatientData?.blood_group}
                  changeHandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Blood Group`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.blood_group,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                >
                  <MenuItem value="">Choose</MenuItem>
                  {bloodGroupList?.map((item) => (
                    <MenuItem value={item}>{t(item)}</MenuItem>
                  ))}
                </MuiSelect>
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  label={t('patient_categorie')}
                  name="patient_categorie"
                  defaultValue={id ? updatePatientData?.patient_categorie : {}}
                  list={patientCategoriesList}
                  isOptionEqualToValue={(option, value) => option === value}
                  getOptionLabel={(option) => option || ''}
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Patient Category`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.patient_categorie,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            </Grid>
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Box sx={pWrapper}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TitleWrapper>
                  <HeadTitle>{t('emergency_contact_info')}</HeadTitle>
                </TitleWrapper>
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('Emergency Contact Person')}
                  name="emergency_contact_person"
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Emergency Contact Person`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.emergency_contact_person,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('emergency_contact_no')}
                  name="emergency_contact_no"
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Emergency Contact No.`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.emergency_contact_no,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('Location')}
                  name="location"
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Location`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.location,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  label={t('Relationship')}
                  name="relationship"
                  changehandler={(newValue) => {
                    dispatch(
                      handlePatientActivityLogs({
                        check: 'addUpdate',
                        id: `Relationship`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singlePatientView?.emergency_relationship,
                      })
                    );
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            </Grid>
          </Box>
        </Grid>
        <Grid item xs={12}>
          <PermissionsGate access={patient_basic_Information?.edit || patient_basic_Information?.add}>
            <Grid item xs={12} align="right">
              <MuiSubmitBtn type="button" text="Cancel" onClick={() => handleCancel()} />
              <MuiSubmitBtn variant="contained" text={id ? t('update') : t('save')} />
            </Grid>
          </PermissionsGate>
        </Grid>
      </Grid>
      {show && <PatientInsuranceModal open={show} close={() => setShow(false)} type={type} />}
      {showCredit && <PatientCreditModal open={showCredit} close={() => setShowCredit(false)} type={type} />}
      {showMegreModal && (
        <PatientProfileMergeModal
          open={showMegreModal}
          close={() => setShowMergeModal(false)}
          singlePatientView={singlePatientView}
        />
      )}
    </>
  );
};

export default PatientProfile;

const titlesList = ['Mr', 'Mrs', 'Miss', 'Ms', 'Dr.', 'Eng.', 'H.E.', 'H.H.', 'H.R.H.', 'Sheikh', 'Sheikha'];

const genderList = ['Male', 'Female', 'Other'];

const marriedList = ['Married', 'Unmarried'];

const religionList = ['Muslim', 'non-Muslim'];

const billTypeList = ['Cash', 'Insurance', 'Credit'];

const bloodGroupList = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'];

const idTypeList = ['ID', 'Iqama', 'PassPort', 'Other Id'];

const patientSourceList = ['Website', 'Instagram', 'Snapchat', 'Facebook', 'Twitter', 'Google', 'Linkedin'];

const patientCategoriesList = ['VIP', 'VVIP'];

const languagesList = ['Arabic', 'English', 'Urdu', 'Hindi', 'Malyalm'];

const locationList = ['Dammam', 'Khubar', 'Al-hasa', 'Jubail', 'Qatif'];

{
  /* <input
                  type="text"
                  id="calender"
                  style={{
                    width: '100%',
                    height: '2.5rem',
                    border: '1px solid #c9c9c9',
                    borderRadius: '4px',
                    outline: 'none',
                    paddingLeft: '14px',
                    paddingRight: '14px',
                  }}
                  onFocus={() => {
                    console.log(document.getElementById('calender'));
                  }}
                  onChange={() => {}}
                /> */
}
