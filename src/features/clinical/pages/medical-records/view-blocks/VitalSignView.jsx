import React, { useEffect } from 'react';
import { TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import { SingleAptClinicVitalSigns } from 'src/features/clinical/config/ClinicalApi';
import moment from 'moment';

const VitalSignView = ({ apptId }) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  // const aptId = pathname?.split('/')[3];
  const { vitalSignsList } = useSelector((state) => state.ClinicalSlice);

  useEffect(() => {
    dispatch(SingleAptClinicVitalSigns(apptId));
  }, []);

  return (
    <>
      {vitalSignsList?.length !== 0 ? (
        <MuiTable headlist={tableHead}>
          {vitalSignsList?.map((item) => (
            <TableRow key={item?.id}>
              <TableCell>{item?.avpu}</TableCell>
              <TableCell>{item?.created_at ? moment(item?.created_at).format('DD-MM-YYYY hh:mm A') : '-'}</TableCell>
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
            </TableRow>
          ))}
        </MuiTable>
      ) : (
        <NoData value={t('vital signs')} />
      )}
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
