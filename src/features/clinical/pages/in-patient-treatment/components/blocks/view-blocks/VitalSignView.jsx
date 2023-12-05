import { Grid, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import { SingleAptClinicVitalSigns } from 'src/features/clinical/config/ClinicalApi';

const VitalSignView = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { vitalSignsList } = useSelector((state) => state.ClinicalSlice);

  useEffect(() => {
    if (vitalSignsList?.length === 0) {
      dispatch(SingleAptClinicVitalSigns(aptId));
    }
  }, []);

  return (
    <>
      <Grid container spacing={2} marginBottom={0} marginTop={0}>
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
            <NoData value={t('completed approvals')} />
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default VitalSignView;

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
