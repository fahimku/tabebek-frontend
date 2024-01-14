import React from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import AssignedPatientsTable from './AssignedPatientsTable';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { handlePatientJson } from '../../config/ApptClassSlice';
import { useSelector } from 'react-redux';
import { Grid } from '@mui/material';

const AssignedPatients = ({ addPatientCount, formData }) => {
  const dispatch = useDispatch();
  const { assignPatientJson } = useSelector((state) => state.ApptClassSlice);
  // console.log(assignPatientJson);

  const handleAddRow = () => {
    dispatch(
      handlePatientJson({
        check: 'addPatient',
      })
    );
  };

  return (
    <>
      <Grid item xs={12}>
        <AssignedPatientsTable data={assignPatientJson} formData={formData} />
      </Grid>
      {/* {assignPatientJson?.length < Number(addPatientCount) && ( */}
        <Grid item xs={12}>
          <MuiSubmitBtn
            variant="contained"
            textSize="1rem"
            marginLeft="0px"
            width="6rem"
            height="2.3rem"
            type="button"
            startIcon={<AddIcon />}
            text={t('Patient')}
            onClick={() => handleAddRow()}
          />
        </Grid>
      {/* )} */}
    </>
  );
};

export default React.memo(AssignedPatients);
