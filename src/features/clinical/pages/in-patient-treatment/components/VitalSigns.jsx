import { Grid, MenuItem, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { handleClinicalReset, handleVitalSigns } from '../../../../clinical/config/ClinicalSlice';
import { HeadTitle } from '../../../../../services/shared/sharedStyle';
import MuiTextField from '../../../../../components/form/MuiTextField';
import MuiSelect from '../../../../../components/form/MuiSelect';
import MuiTable from '../../../../../components/ui/MuiTable';
import NoData from '../../../../../components/ui/NoData';
import { useLocation } from 'react-router-dom';
import { SingleAptClinicVitalSigns } from 'src/features/clinical/config/ClinicalApi';
import VitalSkeleton from '../skeletons/VitalSkeleton';

const VitalSign = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef(false);
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { vital_sign, vitalSignsList, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (vitalSignsList?.length === 0) {
      if (dataFetchRef.current) return;
      setLoading(true);
      dataFetchRef.current = true;
      // dispatch(handleClinicalReset());
      dispatch(SingleAptClinicVitalSigns(aptId))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setLoading(false);
          }
        });
    }
  }, []);

  const calculateBmi = (height, weight) => {
    var heightInCM = height * 30.48;
    var bmi = (weight / ((heightInCM * heightInCM) / 10000)).toFixed(2);

    handleChange(bmi, 'bmi');

    if (bmi < 18.5) {
      handleChange('Underweight 😒', 'bmi_status');
    }

    //If BMI is >=18.5 and <=24.9
    else if (bmi >= 18.5 && bmi <= 24.9) {
      handleChange('Normal Weight 😍', 'bmi_status');
    }

    //If BMI is >= 25 and <= 29.9
    else if (bmi >= 25 && bmi <= 29.9) {
      handleChange('Overweight 😮', 'bmi_status');
    }

    //If BMI is <= 30
    else {
      handleChange('Obese 😱', 'bmi_status');
    }
  };

  const handleChange = (newValue, name) => {
    setIsDraft(true);
    dispatch(
      handleVitalSigns({
        newValue,
        name,
        type: 'single',
      })
    );
  };

  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';

  return (
    <>
      {loading ? (
        <VitalSkeleton />
      ) : (
        <Grid container spacing={2} marginBottom={0} marginTop={0}>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="bp_systollc"
              label={t('systolic B.P.')}
              inputValue={vital_sign?.bp_systollc}
              changehandler={(newValue) => handleChange(newValue, 'bp_systollc')}
            >
              mmHg
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="bp_diastolic"
              label={t('Diastolic B.P')}
              inputValue={vital_sign?.bp_diastolic}
              changehandler={(newValue) => handleChange(newValue, 'bp_diastolic')}
            >
              mmHg
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="temperature"
              label={t('temperature')}
              type="number"
              inputValue={vital_sign?.temperature}
              changehandler={(newValue) => handleChange(newValue, 'temperature')}
            >
              <span
                style={{
                  position: 'absolute',
                  fontSize: '6px',
                  top: '0',
                  right: '1.3rem',
                }}
              >
                o
              </span>
              F
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="height"
              label={t('height')}
              type="number"
              inputValue={vital_sign?.height}
              changehandler={(newValue) => {
                handleChange(newValue, 'height');
                calculateBmi(newValue, vital_sign.weight);
              }}
            >
              feet
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="weight"
              label={t('weight')}
              type="number"
              inputValue={vital_sign?.weight}
              changehandler={(newValue) => {
                handleChange(newValue, 'weight');
                calculateBmi(vital_sign.height, newValue);
              }}
            >
              kg
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="bmi"
              label={t('bmi')}
              readOnly={true}
              inputValue={vital_sign?.bmi}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="bmi_status"
              label={t('bmi(status)')}
              readOnly={true}
              inputValue={vital_sign?.bmi_status}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="respiratory_rate"
              label={t('Respiratory Rate')}
              type="number"
              inputValue={vital_sign?.respiratory_rate}
              changehandler={(newValue) => handleChange(newValue, 'respiratory_rate')}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="heart_rate"
              label={t('Heart Rate(BPM)')}
              type="number"
              inputValue={vital_sign?.heart_rate}
              changehandler={(newValue) => handleChange(newValue, 'heart_rate')}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              name="urine_output"
              label={t('Urine Output')}
              disabled={disabledStatus}
              changehandler={(newValue) => handleChange(newValue, 'urine_output')}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="blood_sugar"
              label={t('Blood Sugar(R)')}
              changehandler={(newValue) => handleChange(newValue, 'blood_sugar')}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              name="spo_two"
              label={t('SPO2')}
              disabled={disabledStatus}
              changehandler={(newValue) => handleChange(newValue, 'spo_two')}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="avpu"
              label={t('AVPU')}
              inputValue={vital_sign?.avpu}
              changeHandler={(newValue) => handleChange(newValue, 'avpu')}
            >
              {avpuList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="trauma"
              label={t('Trauma')}
              inputValue={vital_sign?.trauma}
              changeHandler={(newValue) => handleChange(newValue, 'trauma')}
            >
              {traumaList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="mobility"
              label={t('Mobility')}
              inputValue={vital_sign?.mobility}
              changeHandler={(newValue) => handleChange(newValue, 'mobility')}
            >
              {mobilityList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="oxygen_supplementation"
              label={t('Oxygen Supplementation')}
              inputValue={vital_sign?.oxygen_supplementation}
              changeHandler={(newValue) => handleChange(newValue, 'oxygen_supplementation')}
            >
              {oxygenList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="vital_taken"
              label={t('Vital Taken')}
              inputValue={vital_sign?.vital_taken}
              changeHandler={(newValue) => handleChange(newValue, 'vital_taken')}
            >
              {vitalTakenList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="waist"
              label={t('Waist(cm)')}
              type="number"
              inputValue={vital_sign?.waist}
              changehandler={(newValue) => handleChange(newValue, 'waist')}
            />
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="pulse"
              label={t('pulse')}
              type="number"
              inputValue={vital_sign?.pulse}
              changehandler={(newValue) => handleChange(newValue, 'pulse')}
            >
              bpm
              {/* beats each minute */}
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="sugar_level"
              label={t('sugar level')}
              type="number"
              inputValue={vital_sign?.sugar_level}
              changehandler={(newValue) => handleChange(newValue, 'sugar_level')}
            >
              mg/dL
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="head_circumference"
              label={t('head circumference')}
              type="number"
              inputValue={vital_sign?.head_circumference}
              changehandler={(newValue) => handleChange(newValue, 'head_circumference')}
            >
              cm
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="o_two_saturation"
              label={t('O2 saturation')}
              type="number"
              inputValue={vital_sign?.o_two_saturation}
              changehandler={(newValue) => handleChange(newValue, 'o_two_saturation')}
            >
              %
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="respiration"
              label={t('respiration')}
              type="number"
              inputValue={vital_sign?.respiration}
              changehandler={(newValue) => handleChange(newValue, 'respiration')}
            >
              cpm
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="waist_size"
              label={t('waist size')}
              type="number"
              inputValue={vital_sign?.waist_size}
              changehandler={(newValue) => handleChange(newValue, 'waist_size')}
            >
              inch
            </MuiTextField>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="blood_group"
              label={t('blood_group')}
              inputValue={vital_sign?.blood_group}
              changeHandler={(newValue) => handleChange(newValue, 'blood_group')}
            >
              {bloodGroupList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiTextField
              disabled={disabledStatus}
              name="emi_status"
              label={t('emi status')}
              type="number"
              inputValue={vital_sign?.emi_status}
              changehandler={(newValue) => handleChange(newValue, 'emi_status')}
            >
              m
            </MuiTextField>
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              disabled={disabledStatus}
              rows={3}
              multiline={true}
              name="comment"
              label={t('comments')}
              inputValue={vital_sign?.comment}
              changehandler={(newValue) => handleChange(newValue, 'comment')}
            />
          </Grid>
          <Grid item xs={12}>
            <HeadTitle>{t('Current vitals')}</HeadTitle>
          </Grid>
          <Grid item xs={12}>
            {vitalSignsList?.length !== 0 ? (
              <MuiTable headlist={tableHead}>
                {vitalSignsList?.map((item) => (
                  <TableRow key={item?.id}>
                    <TableCell>{item?.avpu}</TableCell>
                    <TableCell>{item?.created_at}</TableCell>
                    <TableCell>{item?.blood_group}</TableCell>
                    <TableCell>{item?.blood_sugar}</TableCell>
                    <TableCell>{item?.bmi}</TableCell>
                    <TableCell>{item?.bmi_status}</TableCell>
                    <TableCell>{item?.bp_diastolic}</TableCell>
                    <TableCell>{item?.bp_systollc}</TableCell>
                    <TableCell>{item?.emi_status}</TableCell>
                    <TableCell>{item?.head_circumference}</TableCell>
                    <TableCell>{item?.heart_rate}</TableCell>
                    <TableCell>{item?.height}</TableCell>
                    <TableCell>{item?.mobility}</TableCell>
                    <TableCell>{item?.o_two_saturation}</TableCell>
                    <TableCell>{item?.oxygen_supplementation}</TableCell>
                    <TableCell>{item?.pulse}</TableCell>
                    {/* <TableCell>{item?.respiration}</TableCell>
                  <TableCell>{item?.respiratory_rate}</TableCell>
                  <TableCell>{item?.spo_two}</TableCell>
                  <TableCell>{item?.sugar_level}</TableCell>
                  <TableCell>{item?.temperature}</TableCell>
                  <TableCell>{item?.trauma}</TableCell>
                  <TableCell>{item?.urine_output}</TableCell>
                  <TableCell>{item?.vital_taken}</TableCell>
                  <TableCell>{item?.waist}</TableCell>
                  <TableCell>{item?.weight}</TableCell> */}
                  </TableRow>
                ))}
              </MuiTable>
            ) : (
              <NoData value={t('vital signs')} />
            )}
          </Grid>
        </Grid>
      )}
    </>
  );
};

export default VitalSign;

const tableHead = [
  'AVPU',
  'Date & Time',
  'blood group',
  'blood sugar',
  'BMI',
  'BMI(status)',
  'BP diastolic',
  'BP systolic',
  'EMI status',
  'head circumf.',
  'heart rate',
  'height',
  'mobility',
  'o 2 saturation',
  'O supple.',
  'pluse',
];

const bloodGroupList = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
const avpuList = ['Reacts to voice', 'Reacts to pain', 'unresponsive', 'confused', 'Alert', 'New Agitation'];
const traumaList = ['True', 'False'];
const mobilityList = ['Walking', 'With Help', 'Stretcher/Immobile', 'Normal for age'];
const oxygenList = ['True', 'False'];
const vitalTakenList = ['pre-operator', 'post-operator'];

// If your BMI is less than 18.5, it falls within the underweight range.
// If your BMI is 18.5 to 24.9, it falls within the Healthy Weight range.
// If your BMI is 25.0 to 29.9, it falls within the overweight range
