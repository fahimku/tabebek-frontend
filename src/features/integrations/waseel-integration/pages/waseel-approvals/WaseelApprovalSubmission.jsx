import { Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
import { DepartmentList, WaseelInsurance } from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import TawuniyaForm from './TawuniyaForm';
import MalathForm from './MalathForm';
import MedGulfForm from './MedGulfForm';
import GigForm from './GigForm';

const WaseelApprovalSubmission = () => {
  const dispatch = useDispatch();
  const { appointmentData, insuranceForCashPatientList, departmentList, eligibilityData } = useSelector(
    (state) => state.AppointmentSlice
  );
  const { control, handleSubmit, watch, setValue } = useForm({
    defaultValues: {
      insurances_id: '',
      idnumber: '',
      policynumber: '',
      memberid: '',
      departmentid: '',
      approval_type: '',
    },
  });

  const [insuranceValue, setInsuranceValue] = useState('');

  useEffect(() => {
    if (insuranceForCashPatientList?.length === 0) {
      dispatch(WaseelInsurance());
    }
    setValue('idnumber', appointmentData?.patient_id?.iqama_id_no);
  }, []);

  const handleInsurance = (newValue) => {
    dispatch(
      DepartmentList({
        insurances_id: newValue?.insurances_id,
        // department_id:
      })
    );
  };

  return (
    <>
      <Grid
        container
        component="form"
        spacing={2}
        marginTop
        noValidate
        // onSubmit={handleSubmit((data) => handleSave(data))}
      >
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="insurances_id"
            label={t('insurance company')}
            list={insuranceForCashPatientList}
            getOptionLabel={(option) => option?.insurances_name || ''}
            inputValue={insuranceValue}
            onInputChange={(newValue) => setInsuranceValue(newValue)}
            changehandler={(newValue) => handleInsurance(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            name="approval_type"
            label={t('approval type')}
            changeHandler={(newValue) => {
              if (newValue === 1) {
                setValue('memberid', '');
                setValue('policynumber', '');
              } else {
                setValue('idnumber', '');
              }
            }}
            control={control}
            rules={{
              required: false,
            }}
          >
            {approvalTypeList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
      </Grid>
      {watch('insurances_id')?.insurances_id === 20 && watch('approval_type') !== '' && (
        <GigForm approvalType={watch('approval_type')} />
      )}
      {watch('insurances_id')?.insurances_id === 22 && watch('approval_type') !== '' && (
        <MalathForm approvalType={watch('approval_type')} />
      )}
      {watch('insurances_id')?.insurances_id === 23 && watch('approval_type') !== '' && (
        <MedGulfForm approvalType={watch('approval_type')} />
      )}
      {watch('insurances_id')?.insurances_id === 25 && watch('approval_type') !== '' && (
        <TawuniyaForm approvalType={watch('approval_type')} />
      )}
    </>
  );
};

export default WaseelApprovalSubmission;

const approvalTypeList = ['Inpatient', 'Outpatient', 'Delivery', 'Dental', 'Pharmacy'];
// [
//   {
//     insurances_name: 'GIG',
//     receiver_code: '204',
//     insurances_id: 20,
//   },
//   {
//     insurances_name: 'Malath Cooperative Insurance Company',
//     receiver_code: '201',
//     insurances_id: 22,
//   },
//   {
//     insurances_name: 'MEDGULF',
//     receiver_code: '300',
//     insurances_id: 23,
//   },
//   {
//     insurances_name: 'The Company for Cooperative Insurance (Tawuniya)',
//     receiver_code: '102',
//     insurances_id: 25,
//   },
// ];
