import { Grid, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import { getDateFormate } from 'src/constants/helper';
import { GetClinicalPresentComplaint } from 'src/features/clinical/config/ClinicalApi';
import { HeadTitle } from 'src/services/shared/sharedStyle';
import moment from 'moment';

const CheifComplaintView = ({ apptId }) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  // const aptId = pathname?.split('/')[3];
  const { chief_complaints, provisional_diagnosis, hpi_remarks, body_sites, present_illness } = useSelector(
    (state) => state.ClinicalSlice
  );

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dispatch(GetClinicalPresentComplaint(apptId)).then(() => {
      setLoading(false);
    });
  }, []);

  const mainContent = (
    <>
      <Grid container spacing={1} marginBottom={0} marginTop={0}>
        <Grid item xs={12} sm={3}>
          <HeadTitle>{t('cheif Complaints')}</HeadTitle>
          {chief_complaints?.length !== 0 ? (
            <MuiTable headlist={tableHead1}>
              {chief_complaints?.map((item, index) => (
                <TableRow key={index + 1}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item?.chief_complaint}</TableCell>
                </TableRow>
              ))}
            </MuiTable>
          ) : (
            <NoData value={t('chief complaints')} />
          )}
        </Grid>
        <Grid item xs={12} sm={5}>
          <HeadTitle>{t('Diagnosis')}</HeadTitle>
          {provisional_diagnosis?.length !== 0 ? (
            <MuiTable headlist={tableHead2}>
              {provisional_diagnosis?.map((item, index) => (
                <TableRow key={index + 1}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item?.icd_description}</TableCell>
                  <TableCell>{item?.diagnosis_status}</TableCell>
                </TableRow>
              ))}
            </MuiTable>
          ) : (
            <NoData value={t('chief complaints')} />
          )}
        </Grid>
        <Grid item xs={12} sm={4}>
          <HeadTitle>{t('HPI Notes')}</HeadTitle>
          <MuiTextField label={t('')} disabled={true} rows="3" multiline={true} inputValue={hpi_remarks?.title} />
        </Grid>
        <Grid item xs={12}>
          <HeadTitle>{t('Body Site')}</HeadTitle>
          {body_sites?.length !== 0 ? (
            <MuiTable headlist={tableHead3}>
              {body_sites?.map((item, index) => (
                <TableRow key={index + 1}>
                  <TableCell>{item?.body_site}</TableCell>
                  <TableCell>{item?.laterality}</TableCell>
                  <TableCell>{item?.onset}</TableCell>
                  <TableCell>{item?.onset_type}</TableCell>
                  <TableCell>{item?.pain_score}</TableCell>
                </TableRow>
              ))}
            </MuiTable>
          ) : (
            <NoData value={t('chief complaints')} />
          )}
        </Grid>
        <Grid item xs={12}>
          <HeadTitle>{t('Present illness')}</HeadTitle>
          {present_illness?.length !== 0 ? (
            <MuiTable headlist={tableHead4}>
              {present_illness?.map((item, index) => (
                <TableRow key={index + 1}>
                  <TableCell>{item?.location || '-'}</TableCell>
                  <TableCell>{item?.duration || '-'}</TableCell>
                  <TableCell>{item?.quality || '-'}</TableCell>
                  <TableCell>{moment(item?.date_of_onset).format('MM-DD-YYYY') || '-'}</TableCell>
                  <TableCell>{item?.context || '-'}</TableCell>
                  <TableCell>{item?.sign || '-'}</TableCell>
                  <TableCell>{item?.severity || '-'}</TableCell>
                  <TableCell>{item?.modifying_factors || '-'}</TableCell>
                  <TableCell>{item?.notes || '-'}</TableCell>
                </TableRow>
              ))}
            </MuiTable>
          ) : (
            <NoData value={t('chief complaints')} />
          )}
        </Grid>
      </Grid>
    </>
  );
  return mainContent;
};

export default CheifComplaintView;

const tableHead1 = ['sr.', 'complaint'];
const tableHead2 = ['sr.', 'description', 'status'];
const tableHead3 = ['Body Site', 'Laterality', 'Onset', 'Onset Type', 'Pain Score'];
const tableHead4 = [
  'location',
  'duration',
  'quality',
  'date of onset',
  'context',
  'signs',
  'severity',
  'modifying factors',
  'notes',
];
