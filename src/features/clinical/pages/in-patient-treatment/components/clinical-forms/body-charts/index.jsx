import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Grid,
  IconButton,
  Typography,
} from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { sectionAccStyle } from 'src/features/patients/utils/patient-treatmentnotes/add-update-patient-treatment-note/AddPatientTreatmentNote';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useSelector } from 'react-redux';
import { GetClassDocs, GetClassSpeciality } from 'src/features/schedules/pages/appointment-classes/config/ApptClassApi';
import { useDispatch } from 'react-redux';
import { getDateFormate, getToday } from 'src/constants/helper';
import BillingServicesPackagesModal from 'src/features/schedules/pages/appointments/components/utils/blocks/billing-services-packages-modal/BillingServicesPackagesModal';
// import ServicesAndPackagesModal from './ServicesAndPackagesModal';
// import ServicesAndPackagesTable from './ServicesAndPackagesTable';
import { useLocation, useRouteError } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { removeTreatmentSelectedServicesAndPackages } from 'src/features/clinical/config/ClinicalSlice';
import { Height } from '@mui/icons-material';
import BodyChart from 'src/features/body-chart';

const BodyCharts = ({}) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  //   console.log(SingleAptClinicObj);

  const [isExpand, setIsExpand] = useState(false);
  const [open, setOpen] = useState(false);
  const [spList, setSpList] = useState([]);
  const [subSpList, setSubSpList] = useState([]);
  const [docList, setDocList] = useState([]);

  return (
    <>
      <Accordion sx={sectionAccStyle} expanded={isExpand}>
        <AccordionSummary
          onClick={() => setIsExpand(!isExpand)}
          expandIcon={
            <IconButton className="toggleStyle">
              <ExpandMoreIcon />
            </IconButton>
          }
          aria-controls="{sectionCard?.id}"
          id={`panelbodychart`}
          className="summaryStyle"
        >
          {' '}
          Body charts{' '}
        </AccordionSummary>
        <AccordionDetails>
          <Box
            border={'1px solid #ccc'}
            borderRadius={'.4rem'}
            mb={2}
            width={'100%'}
            height={'100px'}
            display={'flex'}
            alignItems={'center'}
            justifyContent={'center'}
          >
            <Typography>No chart added yet.</Typography>
          </Box>
          <Box width={'100%'} display={'flex'}>
            <Button
              variant="outlined"
              size="small"
              sx={{ ml: 'auto', textTransform: 'capitalize' }}
              onClick={() => setOpen(true)}
            >
              Add Chart
            </Button>
          </Box>
        </AccordionDetails>
      </Accordion>
      {open && <BodyChart {...{ open, setOpen }} />}
    </>
  );
};

export default BodyCharts;
