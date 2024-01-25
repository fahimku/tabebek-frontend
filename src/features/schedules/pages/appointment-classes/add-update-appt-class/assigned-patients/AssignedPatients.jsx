import React from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import AssignedPatientsTable from './AssignedPatientsTable';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { handlePatientJson } from '../../config/ApptClassSlice';
import { useSelector } from 'react-redux';
import { AccordionDetails, AccordionSummary, Box, Grid } from '@mui/material';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { toast } from 'react-toastify';

const AssignedPatients = ({ addPatientCount, formData, viewOnly }) => {
  const dispatch = useDispatch();
  const { assignPatientJson } = useSelector((state) => state.ApptClassSlice);
  // console.log(assignPatientJson);

  const handleAddRow = () => {
    if (assignPatientJson?.length < addPatientCount) {
      dispatch(
        handlePatientJson({
          check: 'addPatient',
        })
      );
    }else{
      toast.warn('To add more patients increase your limit.')
    }
  };

  return (
    <>
      <AccordionStyle>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>Assigned Patients: {`(${assignPatientJson?.length})`} </HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
          <AssignedPatientsTable data={assignPatientJson} formData={formData} viewOnly={viewOnly} />
          <Box marginTop={2}>
            {!viewOnly && (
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
            )}
          </Box>
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default React.memo(AssignedPatients);
