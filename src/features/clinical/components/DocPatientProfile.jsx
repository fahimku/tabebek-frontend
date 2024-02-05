import React, { useState } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import { HeadTitle, TitleWrapper, Wrapper } from '../../../services/shared/sharedStyle';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import AddUpdateDocPatientProfile from './AddUpdateDocPatientProfile';
import DropDown from '../../../components/ui/DropDown';
import PatientInfo from './PatientInfo';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { GetCaseSummary, SingleAptClinicView } from '../config/ClinicalApi';
import { useLocation } from 'react-router-dom';
import { useRef } from 'react';
import GoBack from '../../../components/ui/GoBack';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const DocPatientProfile = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const patientId = pathname?.split('/')[3];
  const aptId = pathname?.split('/')[4];
  const dataFetchedRef = useRef();
  const [show, setShow] = useState();

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    dispatch(SingleAptClinicView(patientId));
    const body = {
      appointment_id: aptId,
      patient_id: patientId,
      start_point: 0,
      limit: 10,
    };
    dispatch(GetCaseSummary(body));
  }, []);

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} md={2}>
          <PatientInfo />
        </Grid>
        <Grid item xs={12} md={10} align="right">
          <TitleWrapper>
            <HeadTitle>
              <GoBack to="/clinical" />
              {t('patient demographic details')}
            </HeadTitle>
            <Wrapper>
              <MuiSubmitBtn text="save" height="2.2rem" />
              <MuiSubmitBtn text="finalize" height="2.2rem" />
              <MuiSubmitBtn text="exit" height="2.2rem" />
              <MoreVertIcon onClick={(event) => setShow(event.currentTarget)} />
              {/* menu */}
              <DropDown ddlist={list} control={show} setcontrol={setShow} />
            </Wrapper>
          </TitleWrapper>
          <AddUpdateDocPatientProfile />
        </Grid>
      </Grid>
    </>
  );
};

export default DocPatientProfile;

const list = [
  {
    id: 1,
    title: 'visit summary',
    to: '#',
  },
  {
    id: 2,
    title: 'view appointment',
    to: '#',
  },
  {
    id: 2,
    title: 'add image',
    to: '#',
  },
];
