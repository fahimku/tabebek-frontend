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
import {
  handleBodyCharts,
  removeTreatmentSelectedServicesAndPackages,
} from 'src/features/clinical/config/ClinicalSlice';
import { Height } from '@mui/icons-material';
import BodyChart from 'src/features/body-chart';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiDialog from 'src/components/form/MuiDialog';
import { clinicChartDelete } from 'src/features/clinical/config/ClinicalApi';

const ImgviewModal = ({ open, close, selectedImg }) => {
  return (
    <MuiDialog
      open={open}
      close={close}
      title={`${selectedImg?.index + 1} of ${selectedImg?.total} Body Charts`}
      size="md"
    >
      <Box
        sx={{
          textAlign: 'center',
          img: {
            width: '35rem',
            // height: '25rem',
          },
        }}
      >
        <img src={selectedImg?.imgSrc} alt={selectedImg?.imgSrc} />
      </Box>
    </MuiDialog>
  );
};

const BodyCharts = ({ isMainSection }) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { SingleAptClinicObj, bodyCharts } = useSelector((state) => state.ClinicalSlice);

  const [isExpand, setIsExpand] = useState(false);
  const [open, setOpen] = useState(false);
  const [spList, setSpList] = useState([]);
  const [subSpList, setSubSpList] = useState([]);
  const [docList, setDocList] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedImg, setSelectedImg] = useState(null);

  const handleDeleteImg = (item, index) => {
    if (item?.id) {
      dispatch(clinicChartDelete(item?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleBodyCharts({
                check: 'delete',
                index,
              })
            );
          }
        });
    } else {
      dispatch(
        handleBodyCharts({
          check: 'delete',
          index,
        })
      );
    }
  };

  const handleViewImg = (index, imgSrc) => {
    setSelectedImg({
      index,
      total: bodyCharts?.length,
      imgSrc,
    });
    setShowModal(true);
  };
  // console.log(bodyCharts, 'vvvvvvvvvvvvvvvv');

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
          Body charts
        </AccordionSummary>
        <AccordionDetails>
          {bodyCharts?.length > 0 ? (
            <Box sx={selectedChartImgsStyle}>
              {bodyCharts?.map((item, index) => (
                <Box position="relative">
                  <IconButton className="deleteicon" onClick={() => handleDeleteImg(item, index)}>
                    <DeleteIcon />
                  </IconButton>
                  <img
                    src={item?.chart}
                    className="sImg"
                    alt={item?.chart}
                    onClick={() => handleViewImg(index, item?.chart)}
                  />
                </Box>
              ))}
            </Box>
          ) : (
            <Box sx={nochartStyle}>
              <Typography>No chart added yet.</Typography>
            </Box>
          )}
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
      {open && <BodyChart {...{ open, setOpen, isMainSection }} />}

      {showModal && <ImgviewModal open={showModal} close={() => setShowModal(false)} selectedImg={selectedImg} />}
    </>
  );
};

export default BodyCharts;

const selectedChartImgsStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-start',
  flexWrap: 'wrap',
  '.sImg': {
    width: '10rem',
    height: '8rem',
    border: '1px dashed gray',
    padding: '5px',
    margin: '5px',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  '.deleteicon': {
    position: 'absolute',
    right: '6px',
    top: '6px',
    zIndex: '10',
  },
};

const nochartStyle = {
  border: '1px solid #ccc',
  borderRadius: '.4rem',
  mb: '2',
  width: '100%',
  height: '100px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '5px',
};
