import { pWrapper } from '../AddUpdatePatient';
import {
  Box,
  Grid,
  IconButton,
  ListItemIcon,
  ListItemText,
  MenuItem,
  TableCell,
  TableRow,
  Typography,
} from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import AddIcon from '@mui/icons-material/Add';
import PatientFinInfoTable from './financial-info-table/PatientFinInfoTable';
import { PatientFinantialInfo } from '../../config/PatientApi';
import { useParams } from 'react-router-dom';
// import PatientFinInfoHeader from './PatientFinInfoHeader';
// import PatientFinInfoFilters from './PatientFinInfoFilters';

const PatientFinInfo = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const dataFetchRef = useRef(false);
  const { patientFinantialInfoList, buInPatientList } = useSelector((state) => state.PatientSlice);
  const [loading, setLoading] = useState(false);

  const body = {
    patient_id: id,
    business_unit_id: '',
    start_date: '',
    end_date: '',
  };

  const fetchList = () => {
    setLoading(true);
    dispatch(PatientFinantialInfo(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    fetchList();
  }, []);
  return (
    <>
      <Box sx={pWrapper}>
        <Grid container spacing={2} marginBottom>
          {/* <PatientFinInfoHeader /> */}
          {/* <PatientFinInfoFilters /> */}
          <PatientFinInfoTable tableData={patientFinantialInfoList?.data} loading={loading} />
        </Grid>
      </Box>
    </>
  );
};

export default PatientFinInfo;
